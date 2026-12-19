import AuthForm from "@/components/AuthForm"
export default async function Login({searchParams}: {searchParams: Promise<{error?:string;admin?:string}>}) {
  const {error,admin} = await searchParams
  return <AuthForm error={error} admin={admin} signup={false} />
}
