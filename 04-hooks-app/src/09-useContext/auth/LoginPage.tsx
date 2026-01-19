import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router"
import { UserContext } from "../context/UserContext"
import { toast } from "sonner"



export const LoginPage = () => {

  const {login, } = useContext(UserContext);
  const  [userId, setUserId] = useState('');
  const navigation = useNavigate();


  const handleSubmit = (event:React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    const result = login(+userId);
    
    if(!result){
      toast.error('Usuario no encontrado');
      return;
    }

    //Si todo sale bien entonces redireccionamos al profile
    navigation('/profile');

  }


  return (
    <div className="flex flex-col items-center min-h-screen">
      <h1 className="text-4xl font-bold"> Hello Login</h1>

      <form className="flex flex-col gap-2 my-10"
        onSubmit={handleSubmit}
      >
        <Input
          type='number'
          placeholder="ID del usuario"
          value={userId}
          onChange={e => setUserId(e.target.value)}
        />

        <Button
          type="submit"
        >
          Login
        </Button>
      </form>

      <Link to="/about">
        <Button variant="ghost" >Volver a la pagina principal</Button>
      </Link>
    </div>
  )
}

