import { useEffect, useState } from 'react';
import useSound from "use-sound";
import play from "../assets/sounds/play.wav";
import correct from "../assets/sounds/correct.wav";
import wrong from "../assets/sounds/wrong.wav";

export default function Trivia({
    data,
    setStop,
    questionNumber,
    setQuestionNumber,
}) {


    const [question, setQuestion] = useState(null)
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [className, setClassName] = useState("answer");
    const [letsPlay] = useSound(play);
    const [correctAnswer] = useSound(correct);
    const [wrongAnswser] = useSound(wrong);



    useEffect(() => {
        setQuestion(data[questionNumber - 1])
    },
        [data, questionNumber]);

    // useEffect(() => {
    //     letsPlay();
    // }, [letsPlay]);

    const delay = (duration, callback) => {
        setTimeout(() => {
            callback();
        }, duration);
    };

    const handleClick = (a) => {
        setSelectedAnswer(a);
        setClassName("answer active");
        delay(3000, () => setClassName(a.correct ? "answer correct" : "answer wrong")
        );
        delay(5000, () => {
            if (a.correct) {
                correctAnswer();
                delay(1000, () => {
                    setQuestionNumber((prev) => prev + 1);
                    setSelectedAnswer(null);
                });
            } else {
                wrongAnswser();
                delay(1000, () => {
                    setStop(true);
                });
            }
        });
    };

    return (
        <div className="trivia">
            <div className="question">{question?.question}</div>
            <div className="answers">
                {question?.answers.map((a) => (
                    <div className={selectedAnswer === a ? className : "answer"} onClick={() => handleClick(a)}>{a.text}</div>
                ))}
            </div>
        </div>
    )
}
