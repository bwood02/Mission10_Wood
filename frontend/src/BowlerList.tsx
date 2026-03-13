import {useState, useEffect} from 'react';
import type { Bowler } from './types/bowler';

function BowlerList() {
    const [bowlers, setBowlers] = useState<Bowler[]>([]); 
    // useState is a React hook that creates a var (bowlers) & a function to update it (setBowlers); initializes it to an empty array of Bowlers

    useEffect(() => { // useEffect is a React hook that runs a function ONLY when the component loads or the dependencies change
        const fetchBowler = async () => {
            const response = await fetch("https://localhost:5000/api/bowlers"); // grab the data from the backend (this is the URL to the backend controller)
            const data = await response.json(); // convert the response into a JavaScript array
            setBowlers(data); // store the array in state so the page re-renders with the data
        };
        fetchBowler(); // call the function to fetch the data from the backend
    }, []); // if there's nothing there, bring in an empty array    

    return (
        <>
            <div className="bowler-table-container">
            <table className="bowler-table">
                <thead>
                    <tr> 
                        <th>Name</th>
                        <th>Team Name</th>
                        <th>Address</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Zip</th>
                        <th>Phone Number</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        bowlers.map((b) => (
                            <tr key={b.bowlerId}>
                                <td>{b.bowlerFirstName} {b.bowlerMiddleInit} {b.bowlerLastName}</td>
                                <td>{b.teamName}</td>
                                <td>{b.bowlerAddress}</td>
                                <td>{b.bowlerCity}</td>
                                <td>{b.bowlerState}</td>
                                <td>{b.bowlerZip}</td>
                                <td>{b.bowlerPhoneNumber}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            </div>
        </>
    );
}

export default BowlerList;    