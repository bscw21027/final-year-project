'use client';


export default function Login() {

  return (
    <div className="min-h-screen w-full">
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-3xl font-bold">Log in</h1>
        <p className="mt-2">Log in to your account to continue</p>
        <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md">Log in</button>
      </div>
    </div>
  );
}