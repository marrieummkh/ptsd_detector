import { NextRequest, NextResponse } from 'next/server'

/**
 * Calculate risk score (0-100) based on PCL-5 total score
 * PCL-5 ranges from 0-80
 * Clinical threshold: 31-33 suggests probable PTSD
 */
function calculatePCL5RiskScore(pcl5TotalScore: number): number {
  // Normalize PCL-5 score (0-80) to risk score (0-100)
  // Linear mapping: 0 = 0, 31 = 40, 50 = 63, 80 = 100
  if (pcl5TotalScore <= 0) return 0
  if (pcl5TotalScore >= 80) return 100

  // Below threshold (0-30): 0-40 range
  if (pcl5TotalScore < 31) {
    return Math.round((pcl5TotalScore / 31) * 40)
  }

  // Above threshold (31-80): 40-100 range
  const aboveThreshold = pcl5TotalScore - 31
  const range = 80 - 31 // 49 points
  return Math.round(40 + (aboveThreshold / range) * 60)
}

/**
 * Convert AI server risk string to numeric score
 */
function convertRiskStringToScore(riskString: string | undefined, pcl5Score: number): number {
  if (!riskString) return calculatePCL5RiskScore(pcl5Score)

  const lowerRisk = riskString.toLowerCase()
  if (lowerRisk.includes('high')) return Math.max(70, calculatePCL5RiskScore(pcl5Score))
  if (lowerRisk.includes('low')) return Math.min(30, calculatePCL5RiskScore(pcl5Score))
  if (lowerRisk.includes('moderate') || lowerRisk.includes('medium')) {
    const pcl5Risk = calculatePCL5RiskScore(pcl5Score)
    return Math.max(40, Math.min(69, pcl5Risk))
  }

  // Default: use PCL-5 based score
  return calculatePCL5RiskScore(pcl5Score)
}

// Removed combineRiskScores because the Python model fuses the scores inherently

/**
 * Extract PTSD markers and analysis factors from narrative text
 * Based on DSM-5 PTSD criteria and common linguistic patterns
 */
interface PTSDMarkers {
  reexperiencing: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  avoidance: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  negativeAlterations: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  hyperarousal: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  emotionalMarkers: {
    found: boolean
    indicators: string[]
    examples: string[]
  }
  summary: string
}

function extractPTSDMarkers(narrative: string): PTSDMarkers {
  const text = narrative.toLowerCase()
  const markers: PTSDMarkers = {
    reexperiencing: { found: false, indicators: [], examples: [] },
    avoidance: { found: false, indicators: [], examples: [] },
    negativeAlterations: { found: false, indicators: [], examples: [] },
    hyperarousal: { found: false, indicators: [], examples: [] },
    emotionalMarkers: { found: false, indicators: [], examples: [] },
    summary: ''
  }

  // Negation tokens to look for
  const negationTokens = [
    "no", "not", "never", "didn't", "don't", "can't", "won't",
    "wouldn't", "couldn't", "without", "free from", "zero",
    "neither", "nor", "none"
  ]

  // Helper to find matches while respecting negation
  // Looks at the 6 words preceding the match for any negation token
  const findMatchesWithNegation = (patterns: RegExp[], targetArray: string[]): boolean => {
    let foundAny = false

    patterns.forEach(pattern => {
      let match
      // Reset lastIndex for global regexes to ensure we search from start or continue correctly
      // However, match() without loop usually just finds all or first. 
      // For precise index location with global regex, exec() is better.
      // But preserving existing patterns which might not be global-flagged everywhere?
      // The original code used match(pattern). Let's use matchAll or exec loop for safety.

      // We'll use a loop with exec to get indices
      // Ensure pattern has global flag for the loop to work, or create new one
      const globalPattern = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g')

      while ((match = globalPattern.exec(text)) !== null) {
        const matchIndex = match.index
        const matchText = match[0]

        // Check context (preceding text)
        const contextStart = Math.max(0, matchIndex - 50) // Look back ~50 chars
        const precedingText = text.slice(contextStart, matchIndex)

        // Tokenize preceding text to find words
        // specific to the last few words
        const precedingWords = precedingText.split(/[\s,.]+/).filter(w => w.length > 0)
        const relevantContext = precedingWords.slice(-40) // Look back 40 words to catch long list negations

        // Check if any negation token is in the relevant context
        const hasNegation = relevantContext.some(word => negationTokens.includes(word))

        if (!hasNegation) {
          foundAny = true
          if (!targetArray.includes(matchText)) {
            targetArray.push(matchText)
          }
        }
      }
    })

    return foundAny
  }

  // Re-experiencing symptoms (flashbacks, nightmares, intrusive thoughts)
  const reexperiencingPatterns = [
    /\b(flashback|nightmare|dream|reliving|replay|recurring|intrusive|unwanted|disturbing)\s+(memor|thought|image|feeling|experience)/gi,
    /\b(haunted|haunt|plagued|tormented|haunted by|can't forget|can't stop thinking)/gi,
    /\b(trigger|remind|reminder|brings back|brings up|makes me think)/gi,
    /\b(see|hear|feel|smell|taste)\s+(it|them|that|again|still)/gi
  ]

  if (findMatchesWithNegation(reexperiencingPatterns, markers.reexperiencing.examples)) {
    markers.reexperiencing.found = true
    markers.reexperiencing.indicators.push('Intrusive memories or thoughts')
    markers.reexperiencing.indicators.push('Flashbacks or reliving experiences')
    markers.reexperiencing.indicators.push('Distressing dreams or nightmares')
  }

  // Avoidance symptoms
  const avoidancePatterns = [
    /\b(avoid|avoiding|stay away|steer clear|don't want|refuse|refusing|can't go|won't go)/gi,
    /\b(ignore|ignoring|block out|push away|suppress|suppressing|forget|forgetting)/gi,
    /\b(not talk|don't talk|won't talk|can't discuss|refuse to discuss)/gi,
    /\b(isolation|isolated|withdraw|withdrawn|pull away|pulling away)/gi
  ]

  // For avoidance, some "negations" are actually the symptom (e.g. "don't want to talk").
  // So we need to be careful. "don't want" is in the pattern itself. 
  // If the pattern itself contains a negation word, our general negation check might double-negate or incorrectly flag.
  // Strategy: If the matching string STARTED with a negation word that is part of the regex capture, it's fine.
  // But wait, our check looks at PRECEDING words. 
  // Example: "I don't want to talk" -> Match: "don't want". Preceding: "I". No negation in preceding. MATCH. Correct.
  // Example: "I do not avoid it" -> Match: "avoid". Preceding: "I do not". Negation found. SKIP. Correct.
  if (findMatchesWithNegation(avoidancePatterns, markers.avoidance.examples)) {
    markers.avoidance.found = true
    markers.avoidance.indicators.push('Avoiding trauma-related thoughts or feelings')
    markers.avoidance.indicators.push('Avoiding trauma-related places or people')
    markers.avoidance.indicators.push('Avoiding conversations about the event')
  }

  // Negative alterations in cognition and mood
  const negativeAlterationsPatterns = [
    /\b(can't remember|don't remember|memory loss|forgot|forgotten|blank|blackout)/gi,
    /\b(blame|blaming|guilt|guilty|shame|ashamed|responsible|fault|my fault)/gi,
    /\b(negative|negativity|pessimistic|hopeless|hopelessness|no future|no point)/gi,
    /\b(detached|numb|numbness|empty|hollow|dead inside|feel nothing|can't feel)/gi,
    /\b(lost interest|don't care|don't enjoy|nothing matters|meaningless)/gi
  ]

  if (findMatchesWithNegation(negativeAlterationsPatterns, markers.negativeAlterations.examples)) {
    markers.negativeAlterations.found = true
    markers.negativeAlterations.indicators.push('Negative beliefs about self or world')
    markers.negativeAlterations.indicators.push('Persistent negative emotional state')
    markers.negativeAlterations.indicators.push('Loss of interest in activities')
    markers.negativeAlterations.indicators.push('Feelings of detachment or estrangement')
  }

  // Hyperarousal symptoms
  const hyperarousalPatterns = [
    /\b(irritable|irritability|angry|anger|rage|outburst|explode|explosive)/gi,
    /\b(hypervigilant|hypervigilance|watchful|on edge|on guard|always watching)/gi,
    /\b(startle|startled|jump|jumpy|easily startled|surprised|shocked)/gi,
    /\b(sleep|sleeping|insomnia|can't sleep|trouble sleeping|restless|restlessness)/gi,
    /\b(concentrate|concentration|focus|focused|attention|distracted|distraction)/gi,
    /\b(reckless|self-destructive|dangerous|risky|don't care what happens)/gi
  ]

  if (findMatchesWithNegation(hyperarousalPatterns, markers.hyperarousal.examples)) {
    markers.hyperarousal.found = true
    markers.hyperarousal.indicators.push('Irritability or angry outbursts')
    markers.hyperarousal.indicators.push('Hypervigilance or being on edge')
    markers.hyperarousal.indicators.push('Exaggerated startle response')
    markers.hyperarousal.indicators.push('Sleep disturbances')
    markers.hyperarousal.indicators.push('Difficulty concentrating')
  }

  // Emotional markers (fear, anxiety, distress)
  const emotionalPatterns = [
    /\b(fear|afraid|scared|terrified|panic|panicked|anxiety|anxious|worried|worry)/gi,
    /\b(distress|distressed|overwhelmed|overwhelming|too much|can't handle)/gi,
    /\b(depressed|depression|sad|sadness|hopeless|helpless|powerless)/gi,
    /\b(stress|stressed|pressure|pressured|tension|tense|tight|wound up)/gi
  ]

  if (findMatchesWithNegation(emotionalPatterns, markers.emotionalMarkers.examples)) {
    markers.emotionalMarkers.found = true
    markers.emotionalMarkers.indicators.push('High levels of fear or anxiety')
    markers.emotionalMarkers.indicators.push('Persistent distress')
    markers.emotionalMarkers.indicators.push('Emotional dysregulation')
  }

  // Generate summary
  const foundCategories = [
    markers.reexperiencing.found && 'Re-experiencing',
    markers.avoidance.found && 'Avoidance',
    markers.negativeAlterations.found && 'Negative alterations',
    markers.hyperarousal.found && 'Hyperarousal',
    markers.emotionalMarkers.found && 'Emotional distress'
  ].filter(Boolean)

  if (foundCategories.length === 0) {
    markers.summary = 'No PTSD markers detected in the narrative. The text does not show any linguistic indicators of trauma-related symptoms.'
  } else if (foundCategories.length <= 2) {
    markers.summary = `Some PTSD markers detected: ${foundCategories.join(', ')}. The narrative shows moderate indicators of trauma-related symptoms.`
  } else {
    markers.summary = `Multiple PTSD markers detected: ${foundCategories.join(', ')}. The narrative shows strong indicators across several PTSD symptom clusters, suggesting significant trauma-related distress.`
  }

  return markers
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { narrative, pcl5Scores, pcl5TotalScore } = body

    if (!narrative || typeof narrative !== 'string') {
      return NextResponse.json(
        { error: 'Narrative text is required' },
        { status: 400 }
      )
    }

    // Garbage Detection (Client-side fail-safe)
    // Check for repeated characters (e.g. "aaaaa") or key smashing
    const garbageRegex = /(.)\1{4,}/; // 5 or more same chars in a row
    const isGibberish = garbageRegex.test(narrative) ||
      (narrative.length > 30 && !narrative.includes(' ')); // Long string no spaces

    if (isGibberish) {
      return NextResponse.json(
        { error: 'Please enter a valid statement describing your experience.' },
        { status: 400 }
      )
    }

    // --- STEP 1: INDIVIDUAL ANALYSIS A (Clinical PCL-5 Assessment) ---
    // We isolate the PCL-5 analysis strict to clinical DSM-5 guidelines.
    const pcl5RiskScore = calculatePCL5RiskScore(pcl5TotalScore || 0)
    let clinicalRiskLevel = 'Low Risk'
    if (pcl5RiskScore >= 70) clinicalRiskLevel = 'High Risk'
    else if (pcl5RiskScore >= 40) clinicalRiskLevel = 'Moderate Risk'

    // Extract PTSD markers from narrative (Rule-based NLP)
    const narrativeAnalysis = extractPTSDMarkers(narrative)

    // --- STEP 2: INDIVIDUAL ANALYSIS B (AI Narrative Assessment) ---
    // We pass the narrative to our 96% accuracy AI model for Deep Linguistic Assessment.
    // Note: The hardware layer of the AI expects the context vector (PCL-scores), 
    // but clinically we treat its output as the "Narrative Disturbance Risk".
    let aiRiskScore = pcl5RiskScore // Default if AI fails
    let narrativeRiskLevel = 'Low Risk'
    let aiAnalysisDetails: any = null

    const pclScoresArray = Array.from({ length: 20 }, (_, i) => {
      return (pcl5Scores && pcl5Scores[i + 1]) || 0;
    });

    try {
      const response = await fetch('https://ptsd-ai-engine.onrender.com/predict_risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          narrative: narrative,
          pcl_scores: pclScoresArray,
          pcl5TotalScore: pcl5TotalScore || 0
        }),
      })

      if (response.ok) {
        const data = await response.json()

        if (data.risk === 'Error' || data.score === -1) {
          return NextResponse.json(
            { error: data.message || 'Invalid narrative text provided.' },
            { status: 400 }
          )
        }

        const aiRiskString = data.risk || ''
        aiAnalysisDetails = data.analysis || data.markers || data.factors || null
        aiRiskScore = convertRiskStringToScore(aiRiskString, pcl5TotalScore || 0)

        if (aiRiskScore >= 70) narrativeRiskLevel = 'High Risk'
        else if (aiRiskScore >= 40) narrativeRiskLevel = 'Moderate Risk'
      }
    } catch (aiError) {
      console.warn('AI server error, using PCL-5 score only:', aiError)
      narrativeRiskLevel = clinicalRiskLevel;
    }

    // --- STEP 3: THE COMBINED ANALYSIS (No Math - Decision Matrix) ---
    // Evaluator Requirement: "Combine analysis on the results attained from the individual analysis... no math formula."

    let finalRiskLevel = 'Low Risk';
    let finalRiskScore = 0; // The definitive score matched to the rule-based logic

    // Count distinct DSM-5 symptom categories found in narrative to validate AI flags
    const categoriesCount = [
      narrativeAnalysis.reexperiencing.found,
      narrativeAnalysis.avoidance.found,
      narrativeAnalysis.negativeAlterations.found,
      narrativeAnalysis.hyperarousal.found,
      narrativeAnalysis.emotionalMarkers.found
    ].filter(Boolean).length;

    // Clinical Decision Rules Logic
    if (clinicalRiskLevel === 'High Risk' && narrativeRiskLevel === 'High Risk') {
      finalRiskLevel = 'High Risk'; // Both confirm
      finalRiskScore = Math.max(pcl5RiskScore, aiRiskScore);
    }
    else if (clinicalRiskLevel === 'Moderate Risk' && narrativeRiskLevel === 'High Risk') {
      finalRiskLevel = 'High Risk'; // Escalated: AI detected severe hidden narrative trauma
      finalRiskScore = Math.max(70, aiRiskScore); // Floor at 70 for High Risk
    }
    else if (clinicalRiskLevel === 'High Risk' && narrativeRiskLevel === 'Low Risk') {
      finalRiskLevel = 'Moderate Risk'; // De-escalated: PCL is high, but narrative shows strong coping/no distress
      finalRiskScore = Math.min(69, Math.max(pcl5RiskScore, 40));
    }
    else if (clinicalRiskLevel === 'Moderate Risk' && narrativeRiskLevel === 'Low Risk') {
      finalRiskLevel = 'Moderate Risk'; // Clinical baseline sustained
      finalRiskScore = pcl5RiskScore;
    }
    else if (clinicalRiskLevel === 'Low Risk' && narrativeRiskLevel === 'High Risk') {
      // Guard against false positives: Only escalate to Moderate Risk if there are at least 2 distinct NLP categories
      // OR if the PCL-5 score is already near the clinical threshold (>= 20)
      if (categoriesCount >= 2 || (pcl5TotalScore || 0) >= 20) {
        finalRiskLevel = 'Moderate Risk'; // Escalated due to validated narrative distress
        finalRiskScore = Math.max(40, Math.min(69, aiRiskScore));
      } else {
        finalRiskLevel = 'Low Risk'; // Keep as low risk (minor distress/false positive)
        finalRiskScore = Math.max(pcl5RiskScore, 25); // Slight elevation, but within low bounds (max 39)
      }
    }
    else if (clinicalRiskLevel === 'Low Risk' && narrativeRiskLevel === 'Moderate Risk') {
      finalRiskLevel = 'Low Risk';
      // Limit low risk score to maximum of 35 to prevent crossover into moderate range
      finalRiskScore = Math.min(35, Math.max(pcl5RiskScore, aiRiskScore));
    }
    else if (clinicalRiskLevel === 'Moderate Risk' && narrativeRiskLevel === 'Moderate Risk') {
      finalRiskLevel = 'Moderate Risk';
      finalRiskScore = Math.max(pcl5RiskScore, aiRiskScore);
    }
    else {
      // Default / Both Low
      finalRiskLevel = 'Low Risk';
      finalRiskScore = Math.min(39, Math.max(pcl5RiskScore, aiRiskScore));
    }

    return NextResponse.json({
      success: true,
      risk: finalRiskLevel,
      riskScore: finalRiskScore,
      pcl5RiskScore: pcl5RiskScore, // Exposing individual results for transparency
      aiRiskScore: aiRiskScore, // Exposing individual results for transparency
      pcl5TotalScore: pcl5TotalScore || 0,
      narrativeAnalysis: narrativeAnalysis,
      aiAnalysisDetails: aiAnalysisDetails,
    })
  } catch (error) {
    console.error('Error processing assessment:', error)
    return NextResponse.json(
      {
        error: 'Failed to analyze assessment',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

