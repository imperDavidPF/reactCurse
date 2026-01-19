import { Button } from "@/components/ui/button"
import { UserContext } from "../context/UserContext"
import { useContext } from "react"

export const ProfilePage = () => {

  const {user, logout} = useContext(UserContext);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl">Perfil del usuario</h1>

      <pre className="my-4 w-[50%]">
        {JSON.stringify(user, null, 2)}
      </pre>

      <Button
        onClick={logout}
        variant='destructive'>Salir</Button>
    </div>
  )
}

