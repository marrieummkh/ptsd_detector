"use client"

import { useState, useRef } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export interface PCL5Scores {
  [key: number]: number // question number (1-20) -> score (0-4)
}

interface PCL5QuestionnaireProps {
  onComplete: (scores: PCL5Scores, totalScore: number) => void
  initialScores?: PCL5Scores
}

// PCL-5 Questions based on DSM-5 PTSD symptoms
const PCL5_QUESTIONS = [
  // Cluster B: Re-experiencing (1-5)
  {
    id: 1,
    text: "Repeated, disturbing, and unwanted memories of the stressful experience?",
    cluster: "Re-experiencing",
  },
  {
    id: 2,
    text: "Repeated, disturbing dreams of the stressful experience?",
    cluster: "Re-experiencing",
  },
  {
    id: 3,
    text: "Suddenly feeling or acting as if the stressful experience were actually happening again (as if you were actually back there reliving it)?",
    cluster: "Re-experiencing",
  },
  {
    id: 4,
    text: "Feeling very upset when something reminded you of the stressful experience?",
    cluster: "Re-experiencing",
  },
  {
    id: 5,
    text: "Having strong physical reactions when something reminded you of the stressful experience (for example, heart pounding, trouble breathing, sweating)?",
    cluster: "Re-experiencing",
  },
  // Cluster C: Avoidance (6-7)
  {
    id: 6,
    text: "Avoiding memories, thoughts, or feelings related to the stressful experience?",
    cluster: "Avoidance",
  },
  {
    id: 7,
    text: "Avoiding external reminders of the stressful experience (for example, people, places, conversations, activities, objects, or situations)?",
    cluster: "Avoidance",
  },
  // Cluster D: Negative alterations in cognitions and mood (8-14)
  {
    id: 8,
    text: "Trouble remembering important parts of the stressful experience?",
    cluster: "Negative Alterations",
  },
  {
    id: 9,
    text: "Having strong negative beliefs about yourself, other people, or the world (for example, having thoughts such as: I am bad, there is something seriously wrong with me, no one can be trusted, the world is completely dangerous)?",
    cluster: "Negative Alterations",
  },
  {
    id: 10,
    text: "Blaming yourself or someone else for the stressful experience or what happened after it?",
    cluster: "Negative Alterations",
  },
  {
    id: 11,
    text: "Having strong negative feelings such as fear, horror, anger, guilt, or shame?",
    cluster: "Negative Alterations",
  },
  {
    id: 12,
    text: "Loss of interest in activities that you used to enjoy?",
    cluster: "Negative Alterations",
  },
  {
    id: 13,
    text: "Feeling distant or cut off from other people?",
    cluster: "Negative Alterations",
  },
  {
    id: 14,
    text: "Trouble experiencing positive feelings (for example, being unable to feel happiness or satisfaction or have loving feelings for people close to you)?",
    cluster: "Negative Alterations",
  },
  // Cluster E: Hyperarousal (15-20)
  {
    id: 15,
    text: "Irritable behavior, angry outbursts, or acting aggressively?",
    cluster: "Hyperarousal",
  },
  {
    id: 16,
    text: "Taking too many risks or doing things that could cause you harm?",
    cluster: "Hyperarousal",
  },
  {
    id: 17,
    text: "Being 'superalert' or watchful or on guard?",
    cluster: "Hyperarousal",
  },
  {
    id: 18,
    text: "Feeling jumpy or easily startled?",
    cluster: "Hyperarousal",
  },
  {
    id: 19,
    text: "Having difficulty concentrating?",
    cluster: "Hyperarousal",
  },
  {
    id: 20,
    text: "Trouble falling or staying asleep?",
    cluster: "Hyperarousal",
  },
]

const SCALE_OPTIONS = [
  { value: "0", label: "Not at all" },
  { value: "1", label: "A little bit" },
  { value: "2", label: "Moderately" },
  { value: "3", label: "Quite a bit" },
  { value: "4", label: "Extremely" },
]

export default function PCL5Questionnaire({ onComplete, initialScores = {} }: PCL5QuestionnaireProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scores, setScores] = useState<PCL5Scores>(initialScores)
  const [currentCluster, setCurrentCluster] = useState(0)

  // Group questions by cluster
  const clusters = [
    { name: "Re-experiencing", questions: PCL5_QUESTIONS.filter((q) => q.cluster === "Re-experiencing") },
    { name: "Avoidance", questions: PCL5_QUESTIONS.filter((q) => q.cluster === "Avoidance") },
    {
      name: "Negative Alterations",
      questions: PCL5_QUESTIONS.filter((q) => q.cluster === "Negative Alterations"),
    },
    { name: "Hyperarousal", questions: PCL5_QUESTIONS.filter((q) => q.cluster === "Hyperarousal") },
  ]

  const handleScoreChange = (questionId: number, value: string) => {
    setScores((prev) => ({
      ...prev,
      [questionId]: parseInt(value, 10),
    }))
  }

  const calculateTotalScore = (scores: PCL5Scores): number => {
    return Object.values(scores).reduce((sum, score) => sum + score, 0)
  }

  const getAnsweredCount = (): number => {
    return Object.keys(scores).length
  }

  const getClusterAnsweredCount = (clusterIndex: number): number => {
    const clusterQuestions = clusters[clusterIndex].questions
    return clusterQuestions.filter((q) => scores[q.id] !== undefined).length
  }

  const handleNext = () => {
    if (currentCluster < clusters.length - 1) {
      setCurrentCluster(currentCluster + 1)
      setTimeout(() => {
        containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 50)
    } else {
      // All clusters completed, calculate and submit
      const totalScore = calculateTotalScore(scores)
      onComplete(scores, totalScore)
    }
  }

  const handlePrevious = () => {
    if (currentCluster > 0) {
      setCurrentCluster(currentCluster - 1)
      setTimeout(() => {
        containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 50)
    }
  }

  const currentClusterData = clusters[currentCluster]
  const totalQuestions = PCL5_QUESTIONS.length
  const answeredQuestions = getAnsweredCount()
  const progress = (answeredQuestions / totalQuestions) * 100
  const currentClusterAnswered = getClusterAnsweredCount(currentCluster)
  const currentClusterTotal = currentClusterData.questions.length

  return (
    <div ref={containerRef} className="w-full max-w-4xl mx-auto scroll-mt-24">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">
            Progress: {answeredQuestions} of {totalQuestions} questions answered
          </span>
          <span className="text-sm font-medium text-teal-600">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Current Cluster Header */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>
            Cluster {currentCluster + 1}: {currentClusterData.name}
          </CardTitle>
          <CardDescription>
            {currentClusterData.name === "Re-experiencing" &&
              "Unwanted, upsetting memories, nightmares, flashbacks, emotional distress, or physical reactivity after exposure to traumatic reminders."}
            {currentClusterData.name === "Avoidance" &&
              "Trauma-related thoughts, feelings, or reminders of the traumatic event."}
            {currentClusterData.name === "Negative Alterations" &&
              "Overly negative thoughts and assumptions about oneself or the world; distorted blame of self or others for causing trauma; negative affect; decreased interest in activities; feeling isolated; difficulty experiencing positive affect."}
            {currentClusterData.name === "Hyperarousal" &&
              "Irritability, aggression, risky or destructive behavior, hypervigilance, heightened startle reaction, difficulty concentrating, sleep disturbance."}
          </CardDescription>
          <div className="mt-2 text-sm text-gray-600">
            {currentClusterAnswered} of {currentClusterTotal} questions answered in this cluster
          </div>
        </CardHeader>
      </Card>

      {/* Questions */}
      <div className="space-y-6">
        {currentClusterData.questions.map((question) => (
          <Card key={question.id} className="border-l-4 border-l-teal-500">
            <CardContent className="pt-6">
              <div className="mb-4">
                <Label className="text-base font-semibold text-gray-900 mb-4 block">
                  Question {question.id}: {question.text}
                </Label>
              </div>
              <RadioGroup
                value={scores[question.id]?.toString() || ""}
                onValueChange={(value) => handleScoreChange(question.id, value)}
              >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  {SCALE_OPTIONS.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.value} id={`q${question.id}-${option.value}`} />
                      <Label
                        htmlFor={`q${question.id}-${option.value}`}
                        className="text-sm cursor-pointer flex-1"
                      >
                        <span className="font-medium">{option.value}</span> - {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentCluster === 0}
          className="min-w-32"
        >
          Previous
        </Button>

        <div className="text-sm text-gray-600">
          Cluster {currentCluster + 1} of {clusters.length}
        </div>

        <Button
          onClick={handleNext}
          className="min-w-32 bg-teal-500 hover:bg-teal-600 text-white"
          disabled={currentClusterAnswered < currentClusterTotal}
        >
          {currentCluster === clusters.length - 1 ? "Complete Assessment" : "Next Cluster"}
        </Button>
      </div>

      {/* Score Preview */}
      {Object.keys(scores).length > 0 && (
        <div className="mt-6 p-4 bg-teal-50 border border-teal-200 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Current Total Score:</span>
            <span className="text-2xl font-bold text-teal-700">{calculateTotalScore(scores)}</span>
          </div>
          <div className="text-xs text-gray-600 space-y-1">
            <p>• Clinical Diagnostic Threshold for PTSD: <span className="font-semibold text-teal-700">31 or higher</span></p>
          </div>
        </div>
      )}
    </div>
  )
}

