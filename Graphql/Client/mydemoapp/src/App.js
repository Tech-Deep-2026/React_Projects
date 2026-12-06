import './App.css';
import { gql } from '@apollo/client'
import { useMutation, useQuery } from '@apollo/client/react'
import { useState } from 'react';

const GET_USERS = gql`
  query GetUsers {
    getUsers {
      id
      name
      age
      isMarried
    }
  }
`;

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      id
      name
      age
      isMarried
    }
  }
`;

const CREATE_USER = gql`
  mutation CreateUser($name: String!, $age: Int!, $isMarried: Boolean!) {
    createUser(name: $name, age: $age, isMarried: $isMarried) {
      name
    }
  }
`;

function App() {
  const [ newUser, setNewUser ] = useState({});

  const {
    loading: getUsersLoading,
    error: getUsersError,
    data: getUsersData,
  } = useQuery(GET_USERS);

  const selectedUserId = getUsersData?.getUsers?.[0]?.id;

  const {
    loading: getUserByIdLoading,
    error: getUserByIdError,
    data: getUserByIdData,
  } = useQuery(GET_USER_BY_ID, {
    variables: { id: selectedUserId ?? '' },
    skip: !selectedUserId,
  });

  const [createUser] = useMutation(CREATE_USER, {
    refetchQueries: [{ query: GET_USERS }],
  });

  if (getUsersLoading) return <p>Loading...</p>;
  if (getUsersError) return <p>Error: {getUsersError.message}</p>;
  if (getUserByIdError) return <p>Error: {getUserByIdError.message}</p>;

  const handleCreateUser = async () => {
    console.log(newUser);
    createUser({
      variables: {
        name:newUser.name,
        age: Number(newUser.age),
        isMarried: false,
      },
    });
  };

  return (
    <div className='data'>
      <div>
        <input placeholder='Name...' onChange={(e) => setNewUser ((prev) => ({...prev, name: e.target.value}))}/>
        <input placeholder='Age...' onChange={(e) => setNewUser ((prev) => ({...prev, age: e.target.value}))}/>
        <button onClick={handleCreateUser}>Create User</button>
      </div>
      <h1>User Details:</h1>

      <div>
        {getUserByIdLoading ? (
          <p>Loading user...</p>
        ) : getUserByIdData?.getUserById ? (
          <>
            <h1>Chosen User</h1>
            <p>{getUserByIdData.getUserById.name}</p>
            <p>{getUserByIdData.getUserById.age}</p>
          </>
        ) : (
          <p>No users found.</p>
        )}
      </div>

      <h1>Users</h1>
      <div className='data'>
        {getUsersData.getUsers.map((user) => (
          <div key={user.id}>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            <p>Married: {user.isMarried ? 'Yes' : 'No'}</p>
            <br></br>
          </div>
        )
        )}
      </div>
    </div>
  );
}

export default App;
