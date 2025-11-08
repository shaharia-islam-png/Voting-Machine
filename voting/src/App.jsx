import React, {useState} from "react";
import "./index.css"
function Voting(){
    let [message, setMessage] = useState("");
    let[candidateA,setCandidateA] = useState(0);
    function VoteA(){
        candidateA++
        setCandidateA(candidateA);
        setMessage("Thank you for Voting! Your vote has been recorded.");
        resetVoting();
    }
    let [candidateB, setCandidateB] = useState(0);
    function VoteB(){
        candidateB++
        setCandidateB(candidateB);
        setMessage("Thank you for Voting! Your vote has been recorded.");
        resetVoting();

    }
    let [age, setAge] = useState("");
    function checkAge(e){
        setAge(e.target.value);
    }
    let[isEliggible, setEliggible] = useState(null);
    function Eligibleage(){
        setEliggible(age >= 18);
        setMessage("");
    }
    function resetVoting(){
        setAge("");
        setEliggible(null);
        
    }

    return(
        <div>
    
            <h1 className="heading">University Election 2025</h1>
             
            <input value={age} className="inputField" type="Number" placeholder="Enter Your age"onChange={checkAge}></input><br></br><br></br>
            <button className="submit" onClick={Eligibleage}>Submit</button><br></br><br></br>

             {isEliggible === true?(<div>
            (<h3 className="check">Congratulation, You are Eligible for Vote</h3>)
            {candidateA>candidateB?(<h4 className="LeadingA">Candidate A is Leading</h4>):candidateA<candidateB?(<h4 className="LeadingB">Candidate B is Leading</h4>): (<h4>Vote is Tie</h4>)} <div className="candidates">
            <button className="Abtn" onClick={VoteA}>Vote for Candidate A</button>
            <button className="Bbtn" onClick={VoteB}>Vote for Candidate B</button>
            </div>
            <div className="result">
             <p>Candidate A Votes: {candidateA}</p>
             <p>Candidate B Votes: {candidateB}</p>
            </div></div>): isEliggible === false?(<h3 className="check">Sorry, You are not Eligible for Vote</h3>): null}
     
            <h3 className="check">{message}</h3>
          
        </div>


    )
}
export default Voting