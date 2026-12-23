"use client";

import { useState } from "react";
import Link from "next/link";
import { trackEngagement } from "@/lib/analytics";
const questions = [
  { question: "In which year did Jinnah present the Fourteen Points?", options: ["1916", "1929", "1940"], answer: 1, explanation: "The timeline dates the Fourteen Points to 28–29 December 1929 and describes them as constitutional demands." },
  { question: "Which resolution was adopted at the Muslim League's Lahore session?", options: ["Lucknow Pact", "Lahore Resolution", "Fourteen Points"], answer: 1, explanation: "The All-India Muslim League adopted the Lahore Resolution on 23 March 1940." },
  { question: "What office did Jinnah hold after Pakistan came into existence?", options: ["Governor-General", "Prime Minister", "President of the Assembly"], answer: 0, explanation: "The timeline records Jinnah as Pakistan's first Governor-General." },
  { question: "In which year did Jinnah die in Karachi?", options: ["1947", "1948", "1950"], answer: 1, explanation: "Jinnah died in Karachi on 11 September 1948." },
];

export default function KnowledgeCheck() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.reduce((total, item, index) => total + (answers[index] === item.answer ? 1 : 0), 0);
  return (
    <section className="knowledge-check section-shell" aria-labelledby="knowledge-check-title">
      <div className="container-wide">
        <p className="eyebrow">Optional reflection</p>
        <h2 id="knowledge-check-title" className="serif">What do you remember from the timeline?</h2>
        <p className="reading-copy">Four short questions. No score is saved or shared.</p>
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); trackEngagement("quiz_complete", { score, total: questions.length }); }}>
          {questions.map((item, questionIndex) => <fieldset key={item.question} className="quiz-question"><legend>{questionIndex + 1}. {item.question}</legend><div className="quiz-options">{item.options.map((option, optionIndex) => <label key={option}><input type="radio" name={`question-${questionIndex}`} checked={answers[questionIndex] === optionIndex} onChange={() => { setAnswers((current) => ({ ...current, [questionIndex]: optionIndex })); setSubmitted(false); }} />{option}</label>)}</div>{submitted && <p className={answers[questionIndex] === item.answer ? "quiz-feedback correct" : "quiz-feedback"} role="status">{answers[questionIndex] === item.answer ? "Correct. " : "Review: "}{item.explanation}</p>}</fieldset>)}
          <div className="quiz-actions"><button className="button button-primary" type="submit" disabled={Object.keys(answers).length !== questions.length}>Check answers</button>{submitted && <p role="status">You answered {score} of {questions.length} correctly. Read the <Link href="/timeline">full chronology</Link> to revisit any event.</p>}</div>
        </form>
      </div>
    </section>
  );
}
