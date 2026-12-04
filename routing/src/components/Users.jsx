// import {useEffect, useState} from "react";
// function Users() {
//     const [users, setUsers] = useState([0,5]);
//     useEffect(() => {
//         fetch("https://jsonplaceholder.typicode.com/todos")
//         .then(response=>response.json())
//         .then(data=>setUsers(data))
//         .catch(error=>console.log(error));
//     }, []);
    
//     return(
//         <div>
//             <h1>Todos</h1>
//             {
//                 users.slice(0, 5).map(todos=>(
//                     <p key={todos.id}>{todos.completed ? "Completed" : "Pending"} -  {todos.title}</p>
//                 ))
//             }
//         </div>
//     )

// }

// export default Users;


// BY USING FETCH()
// import {useEffect, useState} from "react";
// function Users() {
//     const [users, setUsers] = useState([]);
//     useEffect(() => {
//         fetch("https://jsonplaceholder.typicode.com/users")
//         .then(response=>response.json())
//         .then(data=>setUsers(data))
//         .catch(error=>console.log(error));
//     }, []);
    
//     return(
//         <div>
//             <h1>Users</h1>
//             {
//                 users.map(user=>(
//                     <p key={user.id}>{user.name} - {user.email}</p>
//                 ))
//             }
//         </div>
//     )

// }

// export default Users;

//BY USING AXIOS


import{useEffect, useState} from "react";
import axios from "axios";
function Users() {
    const [users, setUsers] = useState([]);
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response=>{
            setUsers(response.data);
        })
        .catch(error=>{console.log(error)});
    }, []);

    return(
        <div>
            <h1>Users</h1>
            {
                users.map(user=>(
                    <p key={user.id}>{user.name} - {user.email}</p>
                ))
            }
        </div>
    )

}

export default Users;