import AuthForm from "@/components/AuthForm"
export default async function Signup({searchParams}: {searchParams: Promise<{error?:string}>}) {
  return <AuthForm error={(await searchParams).error} signup />
}
