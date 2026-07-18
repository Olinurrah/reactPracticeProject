import { use } from "react";

const Friends = ({ fetchFriends }) => {

    const friends = use(fetchFriends);

    return (
        <div>
            <h3>Friends List: {friends.length}</h3>
            <ul>
                {friends.map(friend => (
                    <li key={friend.id}>{friend.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default Friends;
