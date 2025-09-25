"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Award, TrendingUp, Users, Target, Calendar } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  avatar: string;
  achievements: string[];
  stats: {
    projectsCompleted: number;
    teamCollaborations: number;
    clientSatisfaction: number;
  };
  joinDate: string;
  spotlightReason: string;
  quote: string;
  skills: string[];
  monthlyHighlights: string[];
}

const spotlightEmployees: Employee[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Senior Product Designer",
    department: "Product Design",
    avatar: "/api/placeholder/64/64",
    achievements: [
      "Led redesign of core user interface",
      "Increased user satisfaction by 40%",
      "Mentored 5 junior designers",
    ],
    stats: {
      projectsCompleted: 12,
      teamCollaborations: 8,
      clientSatisfaction: 95,
    },
    joinDate: "2021-03-15",
    spotlightReason:
      "Exceptional leadership in the recent product redesign that resulted in significant user engagement improvements and positive client feedback.",
    quote:
      "Great design is not just about aesthetics, it's about solving real problems for real people.",
    skills: [
      "UI/UX Design",
      "Figma",
      "User Research",
      "Prototyping",
      "Design Systems",
    ],
    monthlyHighlights: [
      "Completed major dashboard redesign",
      "Conducted 15 user interviews",
      "Presented at design conference",
    ],
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "Lead Software Engineer",
    department: "Engineering",
    avatar: "/api/placeholder/64/64",
    achievements: [
      "Optimized application performance by 60%",
      "Built scalable microservices architecture",
      "Led team of 8 developers",
    ],
    stats: {
      projectsCompleted: 18,
      teamCollaborations: 12,
      clientSatisfaction: 92,
    },
    joinDate: "2020-07-10",
    spotlightReason:
      "Outstanding technical leadership and innovation in building robust, scalable systems that have significantly improved our platform's reliability.",
    quote:
      "Code is poetry written in logic. Every line should serve a purpose.",
    skills: ["React", "Node.js", "TypeScript", "AWS", "Docker", "Kubernetes"],
    monthlyHighlights: [
      "Deployed new microservices",
      "Reduced bug reports by 30%",
      "Mentored 3 new team members",
    ],
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    position: "Marketing Manager",
    department: "Marketing",
    avatar: "/api/placeholder/64/64",
    achievements: [
      "Increased brand awareness by 150%",
      "Launched successful product campaigns",
      "Built strategic partnerships",
    ],
    stats: {
      projectsCompleted: 9,
      teamCollaborations: 6,
      clientSatisfaction: 88,
    },
    joinDate: "2022-01-20",
    spotlightReason:
      "Creative marketing strategies that have driven significant growth in user acquisition and brand recognition across multiple channels.",
    quote:
      "Marketing is about connecting with people on an emotional level and creating genuine value.",
    skills: [
      "Digital Marketing",
      "Content Strategy",
      "Analytics",
      "SEO",
      "Social Media",
    ],
    monthlyHighlights: [
      "Launched new campaign",
      "Increased social engagement by 80%",
      "Organized successful webinar series",
    ],
  },
];

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function EmployeeSpotlight() {
  const [currentSpotlight, setCurrentSpotlight] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  const currentEmployee = spotlightEmployees[currentSpotlight];
  const currentMonth = monthNames[new Date().getMonth()];

  const getYearsOfService = (joinDate: string) => {
    const join = new Date(joinDate);
    const now = new Date();
    const years = Math.floor(
      (now.getTime() - join.getTime()) / (365.25 * 24 * 60 * 60 * 1000)
    );
    return years;
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold flex items-center justify-center space-x-2">
          <Award className="h-6 w-6 text-yellow-500" />
          <span>Employee Spotlight</span>
        </h2>
        <p className="text-muted-foreground">
          Celebrating outstanding contributions this {currentMonth}
        </p>
      </div>

      {/* Main Spotlight Card */}
      <motion.div
        key={currentEmployee.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full transform translate-x-16 -translate-y-16" />

          <CardHeader className="relative">
            <div className="flex items-start space-x-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="relative w-24 h-24 flex-shrink-0 rounded-full overflow-hidden border-4 border-primary/20 bg-gray-100 flex items-center justify-center text-xl font-semibold"
              >
                {currentEmployee.avatar ? (
                  <Image
                    src={currentEmployee.avatar}
                    alt={currentEmployee.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{getInitials(currentEmployee.name)}</span>
                )}
              </motion.div>

              <div className="flex-1 space-y-3">
                <div>
                  <CardTitle className="text-xl">
                    {currentEmployee.name}
                  </CardTitle>
                  <p className="text-muted-foreground">
                    {currentEmployee.position}
                  </p>
                  <Badge variant="outline" className="mt-1">
                    {currentEmployee.department}
                  </Badge>
                </div>

                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {getYearsOfService(currentEmployee.joinDate)} years with
                      us
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>
                      {currentEmployee.stats.clientSatisfaction}% satisfaction
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Spotlight Reason */}
            <div className="bg-primary/5 rounded-lg p-4">
              <h4 className="font-medium mb-2 flex items-center space-x-2">
                <Target className="h-4 w-4" />
                <span>
                  Why {currentEmployee.name.split(" ")[0]} is in the spotlight
                </span>
              </h4>
              <p className="text-sm">{currentEmployee.spotlightReason}</p>
            </div>

            {/* Quote */}
            <div className="text-center italic text-muted-foreground">
              <p>&ldquo;{currentEmployee.quote}&rdquo;</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              {[
                {
                  label: "Projects",
                  value: currentEmployee.stats.projectsCompleted,
                  color: "text-blue-600",
                },
                {
                  label: "Collaborations",
                  value: currentEmployee.stats.teamCollaborations,
                  color: "text-green-600",
                },
                {
                  label: "Satisfaction",
                  value: `${currentEmployee.stats.clientSatisfaction}%`,
                  color: "text-purple-600",
                },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-3 bg-card rounded-lg border"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className={`text-2xl font-semibold ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <h4 className="font-medium mb-3">Core Skills</h4>
              <div className="flex flex-wrap gap-2">
                {currentEmployee.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Show Details Button */}
            <Button
              onClick={() => setShowDetails(!showDetails)}
              variant="outline"
              className="w-full"
            >
              {showDetails ? "Show Less" : "Show More Details"}
            </Button>

            {/* Detailed Information */}
            <motion.div
              initial={false}
              animate={{
                height: showDetails ? "auto" : 0,
                opacity: showDetails ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              {showDetails && (
                <div className="space-y-4 pt-4 border-t">
                  {/* Achievements */}
                  <div>
                    <h4 className="font-medium mb-3 flex items-center space-x-2">
                      <Award className="h-4 w-4" />
                      <span>Key Achievements</span>
                    </h4>
                    <ul className="space-y-2">
                      {currentEmployee.achievements.map(
                        (achievement, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start space-x-2 text-sm"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <span>{achievement}</span>
                          </motion.li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Monthly Highlights */}
                  <div>
                    <h4 className="font-medium mb-3 flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4" />
                      <span>This Months Highlights</span>
                    </h4>
                    <ul className="space-y-2">
                      {currentEmployee.monthlyHighlights.map(
                        (highlight, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start space-x-2 text-sm"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                            <span>{highlight}</span>
                          </motion.li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-center space-x-4">
        <Button
          variant="outline"
          onClick={() =>
            setCurrentSpotlight((prev) =>
              prev === 0 ? spotlightEmployees.length - 1 : prev - 1
            )
          }
        >
          Previous
        </Button>

        <div className="flex space-x-2">
          {spotlightEmployees.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSpotlight ? "bg-primary" : "bg-primary/30"
              }`}
              onClick={() => setCurrentSpotlight(index)}
            />
          ))}
        </div>

        <Button
          variant="outline"
          onClick={() =>
            setCurrentSpotlight(
              (prev) => (prev + 1) % spotlightEmployees.length
            )
          }
        >
          Next
        </Button>
      </div>

      {/* Nomination Call-to-Action */}
      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardContent className="p-6 text-center">
          <Users className="h-8 w-8 mx-auto mb-3 text-primary" />
          <h3 className="font-medium mb-2">Nominate a Colleague</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Know someone who deserves recognition? Nominate them for next months
            spotlight!
          </p>
          <Button size="sm">Submit Nomination</Button>
        </CardContent>
      </Card>
    </div>
  );
}
