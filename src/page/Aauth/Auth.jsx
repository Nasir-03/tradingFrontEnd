import React from 'react'
import './Auth.css'
import SignUpForm from './SignUpForm'
import { Button } from '@/components/ui/button'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import ForgotPasswordForm from './ForgotPasswordForm'
import SigninForm from './SigninForm'

const Auth = () => {

    const navigate = useNavigate();
    const location = useLocation()

  return (
    <div className='h-screen relative authContainer'>
    <div className="absolute inset-0 bg-black/50">
        <div className='bgBlure absolute top-1/2 left-1/2 transform 
        -translate-x-1/2 -translate-y-1/2 flex flex-col justify-center items-center
         h-[35rem] w-[30rem] rounded-md z-50 bg-black bg-opacity-50 shadow-2xl shadow-white'>
           <h1 className='text-6xl font-bold pb-9'>Nasir Treding</h1>

           {location.pathname==="/signup" ? 
           (
            <section className='w-full'>
                <SignUpForm />
                <div>
                    <span className='px-10 py-5'>Have already account</span>
                    <Button variant='link'  onClick={()=> navigate("/signin")}
                        className='cursor-pointer'> 
                        signin
                    </Button>
                </div>

                 <div className='px-10 cursor-pointer'>
                    {/* <span>forgot password</span> */}
                    <Button variant='outline' onClick={()=> navigate("/forgot-password")}
                        className='bg-white text-black text-lg py-5 w-full cursor-pointer mt-5'> 
                        forgot password
                    </Button>
                </div>

            </section>) : location.pathname==="/forgot-password" ?
            (
                <section className='w-full'>
                    <ForgotPasswordForm />

                <div className='flex justify-center'>
                    <span>back to login</span>
                    <Button variant='ghost' onClick={()=> navigate("/signin")}> 
                        signin
                    </Button>
                </div>

                </section>
            ):(
                <section className='w-full'>
                    <SigninForm />

                     <div>
                    <span className='px-10'>don't have an account</span>
                    <Button variant='link' onClick={()=> navigate("/signup")}> 
                        signup
                    </Button>
                </div>
                </section>
            )
             
            }
        

        </div>
      </div>
    </div>
  )
}

export default Auth
