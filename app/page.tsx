import React from 'react'
import Link from 'next/link';

function page() {
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      <Link href="/email-password" className='text-blue-500 underline'>Email Password</Link>
    </div>
  )
}

export default page
