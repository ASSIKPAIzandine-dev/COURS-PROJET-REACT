// export default function Counter() {
//   let ref = useRef(0);
//     console.log(ref);

//   function handleClick() {
//     ref.current++;
//     alert('You clicked ' + ref.current + ' times!');
//   }

//   return (
//     <button onClick={handleClick}>
//       Click me!
//     </button>
//   );
// }

// import { useState, useRef } from 'react';
// export default function Stopwatch() {
//   const [startTime, setStartTime] = useState(null);
//   const [now, setNow] = useState(null);
//   const intervalRef = useRef(null);

//   function handleStart() {
//     setStartTime(Date.now());
//     setNow(Date.now());

//     clearInterval(intervalRef.current);
//     intervalRef.current = setInterval(() => {
//       setNow(Date.now());
//     }, 10);
//   }

//   function handleStop() {
//     clearInterval(intervalRef.current);
//   }

//   let secondsPassed = 0;
//   if (startTime != null && now != null) {
//     secondsPassed = (now - startTime) / 1000;
//   }

//   return (
//     <>
//       <h1>Time passed: {secondsPassed.toFixed(3)}</h1>
//       <button onClick={handleStart}>
//         Start
//       </button>
//       <button onClick={handleStop}>
//         Stop
//       </button>
//     </>
//   );
// }

// import { useRef } from 'react';

// export default function Form() {
//     const inputRef = useRef(null);
//     function handleClick() {
//         inputRef.current.focus();
//     }
//     return (
//         <>
//             <input ref={inputRef} />
//             <button onClick={handleClick}>
//                 Focus the input
//             </button>
//         </>
//     );
// }


// import { useState, useRef } from 'react';

// export default function VideoPlayer() {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const ref = useRef(null);

//   function handleClick() {
//     const nextIsPlaying = !isPlaying;
//     setIsPlaying(nextIsPlaying);

//     if (nextIsPlaying) {
//       ref.current.play();
//     } else {
//       ref.current.pause();
//     }
//   }
//   return (
//     <>
//       <button onClick={handleClick}>
//         {isPlaying ? 'Pause' : 'Play'}
//       </button>
//       <video
//         width="250"
//         ref={ref}
//         onPlay={() => setIsPlaying(true)}
//         onPause={() => setIsPlaying(false)}
//       >
//         <source
//           src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
//           type="video/mp4"
//         />
//       </video>
//     </>
//   );
// }

// import { useRef } from 'react';

// function MyInput({ ref }) {
//   return <input ref={ref} />;
// };

// export default function Form() {
//   const inputRef = useRef(null);

//   function handleClick() {
//     inputRef.current.focus();
//   }

//   return (
//     <>
//       <MyInput ref={inputRef} />
//       <button onClick={handleClick}>
//         Focus the input
//       </button>
//     </>
//   );
// }

// import { useRef } from 'react';
// export default function Formulaire() {
//     const nomRef = useRef(null);
//     const emailRef = useRef(null);
//     function handleSubmit(e) {
//         e.preventDefault();
//         e.preventDefault();
//         alert(
//             "Nom : " + nomRef.current.value +
//             "\nEmail : " + emailRef.current.value
//         );
//         nomRef.current.value = '';
//         emailRef.current.value = '';
//         nomRef.current.focus();
//     }
//     return (
//         <form onSubmit={handleSubmit}>
//             <h2>Formulaire d'inscription</h2>
//             <input
//                 ref={nomRef}
//                 type="text"
//                 placeholder="Votre nom"
//                 required
//             />
//             <br /><br />
//             <input
//                 ref={emailRef}
//                 type="email"
//                 placeholder="Votre email"
//                 required
//             />
//             <br /><br />
//             <button type="submit">
//                 Envoyer
//             </button>
//         </form>
//         );
// }

// import { useMemo, useState } from 'react';
// export default function TodoList({ todos, tab }) {
//     const [theme, setTheme] = useState('light');
//     const visibleTodos = useMemo(() => {
//         return filterTodos(todos, tab);
//     }, [todos, tab]);
//     return (

//         < div className={theme} >
//             <button onClick={() =>
//                 setTheme(theme === 'light' ? 'dark' : 'light')
//             }>
//                 Changer le thème
//             </button>
//             <ul>
//                 {visibleTodos.map(todo => (
//                     <li key={todo.id}>{todo.text}</li>
//                 ))}
//             </ul>
//         </div >
//     );
// }
// function filterTodos(todos, tab) {
//     if (tab === 'all') return todos;
//     return todos.filter(todo =>
//         tab === 'completed' ? todo.completed : !todo.completed
//     );
// }http://localhost:5173/


// import { useMemo, useState } from 'react';
//  export function TodoList({ todos, tab }) {
//     const [theme, setTheme] = useState('light');
//     const visibleTodos = useMemo(
//         () => filterTodos(todos, tab),
//         [todos, tab]
//     );
//     const list = useMemo(() => {
//         return (
//             <ul>
//                 {visibleTodos.map(todo => (
//                     <li key={todo.id}>{todo.text}</li>
//                 ))}
//             </ul>
//         );
//     }, [visibleTodos]);
//     return (
//         <div className={theme}>
//             <button onClick={() =>
//                 setTheme(theme === 'light' ? 'dark' : 'light')
//             }>
//                 Changer le thème
//             </button>
//             {list}
//         </div>
//     );
// }

// import { memo, useMemo, useState } from 'react';
// const List = memo(function List({ items }) {
//     return (
//         <ul>
//             {items.map(item => (
//                 <li key={item.id}>{item.text}</li>
//             ))}
//         </ul>
//     );
// });
// function TodoList({ todos, tab }) {
//     const [theme, setTheme] = useState('light');
//     const visibleTodos = useMemo(
//         () => filterTodos(todos, tab),
//         [todos, tab]
//     );
//     return (
//         <div className={theme}>
//             <button onClick={() =>
//                 setTheme(theme === 'light' ? 'dark' : 'light')
//             }>
//                 Changer le thème
//             </button>
//             <List items={visibleTodos} />
//         </div>
//     );
// }

// import { useState } from 'react';
// import { createTodos } from './utils.js';
// import TodoList from './TodoList.js';

// const todos = createTodos();

// export default function App() {
//   const [tab, setTab] = useState('all');
//   const [isDark, setIsDark] = useState(false);
//   return (
//     <>
//       <button onClick={() => setTab('all')}>
//         All
//       </button>
//       <button onClick={() => setTab('active')}>
//         Active
//       </button>
//       <button onClick={() => setTab('completed')}>
//         Completed
//       </button>
//       <br />
//       <label>
//         <input
//           type="checkbox"
//           checked={isDark}
//           onChange={e => setIsDark(e.target.checked)}
//         />
//         Dark mode
//       </label>
//       <hr />
//       <TodoList
//         todos={todos}
//         tab={tab}
//         theme={isDark ? 'dark' : 'light'}
//       />
//     </>
//   );
// }


// import { useState, useCallback } from 'react';

// export function TodoList() {
//   const [todos, setTodos] = useState([]);

//   const handleAddTodo = useCallback((text) => {
//     const newTodo = {
//       id: Date.now(),
//       text: text
//     };

//     setTodos([...todos, newTodo]);
//   }, [todos]);

//   return (
//     <div>
//       <button onClick={() => handleAddTodo("Apprendre React")}>
//         Ajouter une tâche
//       </button>

//       {todos.map(todo => (
//         <p key={todo.id}>{todo.text}</p>
//       ))}
//     </div>
//   );
// }


// import { useCallback, useEffect } from 'react';

// export function ChatRoom({ roomId }) {

//   const createOptions = useCallback(() => {
//     return {
//       serverUrl: 'https://localhost:1234',
//       roomId: roomId
//     };
//   }, [roomId]);

//   useEffect(() => {
//     const options = createOptions();

//     const connection = createConnection(options);

//     connection.connect();

//     return () => connection.disconnect();

//   }, [createOptions]);

//   return <h2>Salon : {roomId}</h2>;
// }

// import { useCallback, useContext } from 'react';

// function useRouter() {
//   const { dispatch } = useContext(RouterStateContext);

//   const navigate = useCallback((url) => {
//     dispatch({
//       type: 'navigate',
//       url: url
//     });
//   }, [dispatch]);

//   const goBack = useCallback(() => {
//     dispatch({
//       type: 'back'
//     });
//   }, [dispatch]);

//   return {
//     navigate,
//     goBack
//   };
// }


//  export function ReportList({ items }) {
//   return (
//     <article>
//       {items.map(item => {
//         const handleClick = useCallback(() => {
//           sendReport(item);
//         }, [item]);

//         return (
//           <figure key={item.id}>
//             <Chart onClick={handleClick} />
//           </figure>
//         );
//       })}
//     </article>
//   );
// }


// import { useState, useCallback } from 'react';

// export default function GestionEtudiants() {
//     const [etudiants, setEtudiants] = useState([]);

//     const ajouterEtudiant = useCallback((nom) => {
//         const nouvelEtudiant = {
//             id: Date.now(),
//             nom: nom
//         };

//         setEtudiants(liste => [
//             ...liste,
//             nouvelEtudiant
//         ]);
//     }, []);

//     return (
//         <div>
//             <h2>Gestion des étudiants</h2>

//             <button onClick={() => ajouterEtudiant("Ama")}>
//                 Ajouter Ama
//             </button>

//             <button onClick={() => ajouterEtudiant("Koffi")}>
//                 Ajouter Koffi
//             </button>

//             <ul>
//                 {etudiants.map(etudiant => (
//                     <li key={etudiant.id}>
//                         {etudiant.nom}
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// }

// import { memo, useMemo, useState } from 'react';
// const List = memo(function List({ items }) {
//     return (
//         <ul>
//             {items.map(item => (
//                 <li key={item.id}>{item.text}</li>
//             ))}
//         </ul>
//     );
// });
// export default function TodoList({ todos, tab }) {
//     const [theme, setTheme] = useState('light');
//     const visibleTodos = useMemo(
//         () => filterTodos(todos, tab),
//         [todos, tab]
//     );
//     return (
//         <div className={theme}>
//             <button onClick={() =>
//                 setTheme(theme === 'light' ? 'dark' : 'light')
//             }>
//                 Changer le thème
//             </button>
//             <List items={visibleTodos} />
//         </div>
//     );
// }

// import { useMemo } from 'react';
// export default function Dropdown({ allItems, text }) {
//     const searchOptions = useMemo(() => ({
//         matchMode: 'whole-word',
//         text
//     }), [text]);
//     const visibleItems = useMemo(() => {
//         return searchItems(allItems, searchOptions);
//     }, [allItems, searchOptions]);
//     return (
//         <ul>
//             {visibleItems.map(item => (
//                 <li key={item.id}>{item.name}</li>
//             ))}
//         </ul>
//     );
// }

// import { useMemo, useState } from 'react';
// export default function Panier() {
// const [produits] = useState([
// { id: 1, nom: 'Clavier', prix: 10000, quantite: 2 },
// { id: 2, nom: 'Souris', prix: 5000, quantite: 1 },
// { id: 3, nom: 'Écran', prix: 75000, quantite: 1 }
// ]);
// const [theme, setTheme] = useState('clair');
// const total = useMemo(() => {
// return produits.reduce((somme, produit) => {
// return somme + produit.prix * produit.quantite;
// }, 0);
// }, [produits]);
// return (
// <div className={theme}>
// <h2>Mon panier</h2>
// {produits.map(produit => (
// <p key={produit.id}>
// {produit.nom} : {produit.quantite} × {produit.prix} F
// </p>
// ))}
// <h3>Total : {total} F CFA</h3>
// <button onClick={() =>
// setTheme(theme === 'clair' ? 'sombre' : 'clair')
// }>
// Changer le thème
// </button>
// </div>
// );
// }
