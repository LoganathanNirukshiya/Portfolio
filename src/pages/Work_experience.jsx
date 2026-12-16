
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Experience = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 1000], [0, -100]);

    const responsibilities = [
        "Performed the role of Intern – Software Tester for an EHR & Case Management product, helping ensure the quality and reliability of deliverables throughout the software development lifecycle.",

        "Participated in requirement-gathering sessions and provided valuable feedback to refine and clarify product requirements.",

        "Developed and executed test cases covering new and existing functionality against documented requirements and functional specifications.",

        "Performed manual testing across various stages of the Software Development Life Cycle (SDLC).",

        "Maintained the regression test suite, keeping test cases up to date as product functionality changed and expanded.",

        "Identified, reported, and tracked software defects in the issue tracking system, following VitalHub's documented standards for defect reporting.",

        "Helped maintain overall system quality by following the team's established quality procedures and processes.",

        "Participated in regular team stand-ups, sprint activities, and status meetings.",

        "Collaborated effectively with QA and Development team members, contributing to a positive and supportive team environment.",

        "Participated in an AI hackathon and demonstrated an AI chatbot developed for internal company document handling.",

        "Participated in monthly QA meetups and knowledge-sharing sessions to stay updated on testing practices and industry trends."
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <motion.div
            className="max-w-6xl mx-auto px-4"
            style={{ y }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center space-y-6 mb-16"
            >
                <motion.h1
                    className="text-4xl md:text-6xl font-bold text-white"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Work Experience
                </motion.h1>

                <motion.p
                    className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    My professional journey in software quality assurance,
                    where I have gained practical experience in software
                    testing, collaboration, and continuous learning.
                </motion.p>
            </motion.div>

            {/* Experience Card */}
            <motion.div
                className="max-w-5xl mx-auto"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="bg-gray-900/70 border border-gray-700 rounded-2xl p-6 md:p-10 shadow-xl">

                    {/* Company and Role */}
                    <div className="border-b border-gray-700 pb-8 mb-8">

                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

                            <div>
                                <h2 className="text-2xl md:text-3xl font-bold text-white">
                                    Intern – Software Tester
                                </h2>

                                <h3 className="text-xl text-green-400 font-semibold mt-2">
                                    VitalHub Innovations Lab
                                </h3>
                            </div>

                            <span className="inline-block bg-green-500/10 text-green-400 border border-green-500/30 px-4 py-2 rounded-lg text-sm font-medium w-fit">
                                03 December 2025 – 02 December 2026
                            </span>

                        </div>

                        {/* Project Information */}
                        <div className="mt-6 bg-gray-800/70 rounded-xl p-5">

                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">
                                Project
                            </p>

                            <h3 className="text-xl text-white font-semibold">
                                CaseWorks
                            </h3>

                            <p className="text-gray-400 mt-2 leading-relaxed">
                                Canadian Healthcare Case Management System
                            </p>

                            <p className="text-gray-300 mt-3 leading-relaxed">
                                Worked on an Electronic Health Record (EHR)
                                and Case Management product, contributing
                                to product quality through manual testing,
                                regression testing, defect tracking, and
                                collaboration with cross-functional teams.
                            </p>
                        </div>
                    </div>

                    {/* Responsibilities */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-8">
                            Roles & Responsibilities
                        </h3>

                        <motion.div
                            className="space-y-6"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {responsibilities.map((item, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    className="flex gap-4 items-start group"
                                >
                                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 font-semibold text-sm group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
                                        {index + 1}
                                    </div>

                                    <p className="text-gray-300 leading-relaxed pt-1.5">
                                        {item}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Key Skills */}
                    <div className="mt-12 pt-8 border-t border-gray-700">

                        <h3 className="text-2xl font-bold text-white mb-6">
                            Skills & Areas of Experience
                        </h3>

                        <div className="flex flex-wrap gap-3">
                            {[
                                "Manual Testing",
                                "Functional Testing",
                                "Regression Testing",
                                "Test Case Design",
                                "Test Execution",
                                "Defect Tracking",
                                "SDLC",
                                "Agile / Scrum",
                                "Requirement Analysis",
                                "EHR & Case Management",
                                "AI Chatbot",
                                "Team Collaboration"
                            ].map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-4 py-2 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-sm font-medium hover:bg-green-500 hover:text-white transition-all duration-300"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </motion.div>

            {/* Closing Section */}
            <motion.div
                className="text-center mt-16 mb-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Always Learning, Always Improving
                </h3>

                <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                    This experience strengthened my foundation in software
                    quality assurance and encouraged me to continuously
                    explore new testing tools, technologies, and practices.
                </p>
            </motion.div>

        </motion.div>
    );
};

export default Experience;
