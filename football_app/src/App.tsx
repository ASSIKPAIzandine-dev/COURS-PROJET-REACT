// import { useState } from "react";
// import Menu from "./Menu";
// export default function App() {
//     console.log("Render");

//     //Hook
//     const [teams, setTeams] = useState<string[]>([

//         'elephants',
//         'eperviers',
//         'black stars',
//         'etalons du BF',


//     ]
//     );

//     // Action 
//     const deleteLastTeamHandler = (e) => {
//         teams.pop();
//         console.log(teams);
//         //setTeams(Array.from(teams))
//         setTeams([...teams]);
//     }

//     // Render
//     return (
//         <div>
             
//             <h3>Equipes</h3>
//             <button onClick={deleteLastTeamHandler} >Delete last</button>
//             <ul>
//                 {teams.map((team, index) => <li>{team}</li>)}
//             </ul>
//         </div>)

// }

// export function HomePage(){
//     return  (
//           <main>
//             Home page
//         </main>

//     );
// }

// import { useState } from 'react';
// import ProductPage from './ProductPage';

// export default function App() {
//   const [isDark, setIsDark] = useState(false);
//   return (
//     <>
//       <label>
//         <input
//           type="checkbox"
//           checked={isDark}
//           onChange={e => setIsDark(e.target.checked)}
//         />
//         Dark mode
//       </label>
//       <hr />
//       <ProductPage
//         referrerId="wizard_of_oz"
//         productId={123}
//         theme={isDark ? 'dark' : 'light'}
//       />
//     </>
//   );
// }