// a TypeScript (ts) file
// this needs to match the backend JSON model for bowler EXACTLY
//  - KEY: the field MUST start with a lowercase letter, and be camelCase 
export type Bowler = {
    bowlerId: number;
    bowlerFirstName: string;
    bowlerMiddleInit: string;
    bowlerLastName: string;
    teamName: string;
    bowlerAddress: string;
    bowlerCity: string;
    bowlerState: string;
    bowlerZip: string;
    bowlerPhoneNumber: string;
}