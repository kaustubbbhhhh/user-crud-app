"use client"

import Link from 'next/link';
import {getUsers} from '@/lib/api';
import {useState, useEffect} from 'react';

export default function Users() {

  const [users, setUsers] = useState([]);

  useEffect(()=> {
    getUsers().then(data => setUsers(data));
  },[]);

  return (
   <table>
    <thead>
      <tr>
        <th scope="col">S.No.</th>
        <th scope="col">Name</th>
        <th scope="col">Email</th>
        <th scope="col">Action</th>
      </tr>
    </thead>

    <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>
              <Link href={`/users/${user.id}` }>
                view
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
   </table>
  );
}
