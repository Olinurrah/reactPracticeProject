import { use } from "react";

const ApifetchPsge = ({fetchUsers}) => {


    const users = use(fetchUsers);
    return (
        <div>
            <h3>users: {users.length}</h3>
            <ul>
                {users.map(user => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default ApifetchPsge;