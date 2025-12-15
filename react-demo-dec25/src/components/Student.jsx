import React, { useState } from "react";
function Student(props) {
    const [marks, setMarks] = useState(35);
    const increaseMarks = () => {
        if (marks >= 100) {
            alert("student marks cannot be more than 100");
            return;
        }
        setMarks(marks + 5);
    };
    return (
        <div style={{ padding: "20px", border: "1px solid #ccccccff", width: "400px" }}>
            <h3>Student details are Roll Number = {props.rollNo} and Name = {props.firstName}</h3>
            <button onClick={increaseMarks}>
                Click to increase Marks by 5
            </button>
            <h4>Student Marks {marks}</h4>
        </div>
    );
}
export default Student;