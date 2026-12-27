import { authenticate } from "@/lib/actions/account"

const errors: Record<string,string> = {
  fields: "Enter a valid email and a password with 10 to 128 characters.",
  credentials: "Check your email and password.",
  verification: "The code was incorrect or the sign-in expired. Log in again to retry.",
  exists: "This email already has an account. Log in instead.",
  invite: "The admin invitation code is invalid.",
  unavailable: "Login service unavailable. Please try again."
}

export default function AuthForm({signup,error,admin}: {signup:boolean;error?:string;admin?:string}) {
  return <main className="studio mx-auto max-w-lg px-6 py-16">
    <p className="kicker">MAYHEM LABO</p>
    <h1 className="mb-8 text-4xl font-black">{signup ? "Create account" : admin ? "Admin login" : "Log in"}</h1>
    <form action={authenticate} className="space-y-5">
      <input type="hidden" name="mode" value={signup ? "signup" : "login"} />
      <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254}/></label>
      <label>Password<input type="password" name="password" autoComplete={signup ? "new-password" : "current-password"} required minLength={10} maxLength={128} placeholder="At least 10 characters"/></label>
      {signup && <details><summary className="cursor-pointer text-sm text-neutral-400">Have an admin invitation?</summary>
        <label className="mt-3">Admin code<input type="password" autoComplete="off" name="invite"/></label>
      </details>}
      {error && Object.prototype.hasOwnProperty.call(errors,error) && <p role="alert" className="text-red-400">{errors[error]}</p>}
      <button className="submit w-full">{signup ? "Sign up" : "Log in"}</button>
    </form>
    <p className="mt-6 text-sm">{signup ? "Already registered? " : "New here? "}
      <a className="text-red-400" href={signup ? "/login" : "/signup"}>{signup ? "Log in" : "Sign up"}</a></p>
  </main>
}
