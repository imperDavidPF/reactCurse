import { use, useEffect, type Usable } from "react"
import { getUserAction, type User } from "./api/get-user-actions"

interface Props {
    getUser: Usable<User>
}
export const ClientInformation = ({getUser}: Props) => {

    const user = use(getUser);


    return (
        <div className="bg-gradient flex flex-col gap-4"> 
        <h2 className="text-4xl font-thin text-white">{user.name} - #123</h2>
        <p className="text-white text-2xl ">{user.location}</p>
        <p className="text-white text-2xl ">{user.role}</p>
        </div>
    )
}


