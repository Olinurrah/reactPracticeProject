import React, { useState } from 'react';

const ObjectManupulate = () => {
    const [person, setPerson] = useState({
  firstName: "Barbara",
  lastName: "Hepworth",
  email: "bhepworth@sculpture.com",
});


const handleFN = (e) => {
    setPerson({
        ...person,
        // firstName: e.target.value,
        [e.target.name]:e.target.value,
    
    })
}
    return (
        <div>
          <h1>obj</h1>
          {/* <label >firstName: 
            <input name='fristName'  onChange={handleFN} value={person.firstName}/> </label> */}
            <input className='border p-2 my-4 ' placeholder='enter First name' name="firstName" onChange={handleFN} />
            <input className='border p-2 my-4 mx-2' placeholder='enter last name' name="lastName" onChange={handleFN} />
            <div className='border'>
                <p>{person.firstName}</p>
                <p>{person.lastName}</p>
                <p>{person.email}</p>
            </div>
        </div>
    );
};

export default ObjectManupulate;