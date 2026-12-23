"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackEngagement } from "@/lib/analytics";
const questions = [
  { question: "In which year did Jinnah present the Fourteen Points?", options: ["1916", "1929", "1940"], answer: 1, explanation: "The National Assembly's historical chronology dates their presentation to Delhi on 28 March 1929.", source: "https://na.gov.pk/uploads/documents/1393237355_142.pdf", sourceName: "National Assembly of Pakistan Gazette" },
  { question: "Which resolution was adopted at the Muslim League's Lahore session?", options: ["Lucknow Pact", "Lahore Resolution", "Fourteen Points"], answer: 1, explanation: "The Lahore Resolution of March 1940 called for independent states in Muslim-majority regions.", source: "https://na.gov.pk/uploads/documents/1393237355_142.pdf", sourceName: "National Assembly of Pakistan Gazette" },
  { question: "Which office did Jinnah take up on 15 August 1947?", options: ["Governor-General", "Prime Minister", "Chief Justice"], answer: 0, explanation: "Jinnah was sworn in as Pakistan's first Governor-General on 15 August 1947.", source: "https://na.gov.pk/uploads/documents/1393237355_142.pdf", sourceName: "National Assembly of Pakistan Gazette" },
  { question: "In which year did Jinnah die in Karachi?", options: ["1947", "1948", "1950"], answer: 1, explanation: "Jinnah died on 11 September 1948.", source: "https://pid.gov.pk/site/profile/1", sourceName: "Government of Pakistan profile" },
];

export default function KnowledgeCheck({ variant = "journey" }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.reduce((total, item, index) => total + (answers[index] === item.answer ? 1 : 0), 0);
  return (
    <section className="knowledge-check section-shell" aria-labelledby="knowledge-check-title">
      <div className="container-wide">
        <p className="eyebrow">Optional reflection</p>
        <h2 id="knowledge-check-title" className="serif">{variant === "journey" ? "What stayed with you from the journey?" : "What do you remember from the timeline?"}</h2>
        <p className="reading-copy">Four short questions. Your answers stay on this page.</p>
        <form onSubmit={(event) => { event.preventDefault(); if (submitted) return; setSubmitted(true); trackEngagement("quiz_complete", { total: questions.length }); }}>
          {questions.map((item, questionIndex) => <fieldset key={item.question} className="quiz-question"><legend>{questionIndex + 1}. {item.question}</legend><div className="quiz-options">{item.options.map((option, optionIndex) => <label key={option}><input type="radio" name={`question-${questionIndex}`} checked={answers[questionIndex] === optionIndex} onChange={() => { setAnswers((current) => ({ ...current, [questionIndex]: optionIndex })); setSubmitted(false); }} />{option}</label>)}</div>{submitted && <div className={answers[questionIndex] === item.answer ? "quiz-feedback correct" : "quiz-feedback"} role="status"><p>{answers[questionIndex] === item.answer ? "Correct. " : "Review: "}{item.explanation}</p><a href={item.source} target="_blank" rel="noreferrer">{item.sourceName}</a></div>}</fieldset>)}
          <div className="quiz-actions"><button className="button button-primary" type="submit" disabled={Object.keys(answers).length !== questions.length}>Check answers</button>{submitted && <p role="status">You answered {score} of {questions.length} correctly.</p>}</div>
          {submitted && <div className="journey-quiz-related"><p>Related archive records</p><nav aria-label="Related archive records after the knowledge check"><Link href="/timeline">Timeline <ArrowRight size={14} /></Link><Link href="/speeches#constituent-assembly-1947">Speeches <ArrowRight size={14} /></Link><Link href="/quotations#freedom-constituent-assembly">Quotations <ArrowRight size={14} /></Link><Link href="/sources">Sources <ArrowRight size={14} /></Link></nav></div>}
        </form>
      </div>
    </section>
  );
}
