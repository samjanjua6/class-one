import { NavLink, Outlet  } from "react-router-dom"


function UOGMandi(){
    return(
        <div>
            <h1>This page is for uog mandi bahauddin students</h1>
        </div>
    )
}
function UOGHafiz(){
    return (
        <div>
            <h1>This page is for uog hafiz hayat campus</h1>
        </div>
    )
}
function UOG(){
    return(
        <div>
            <h1>UOG Campuses</h1>
            <NavLink to={'/UOG/UOGHafiz'}>UOG Main Campus </NavLink>
            <NavLink to={'/UOG/UOGMandi'}>UOG sub-campus </NavLink>
            <Outlet/>
        </div>
    )
}
export {UOG,UOGMandi,UOGHafiz}
