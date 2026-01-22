import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'
import React, { useState } from 'react'

const AccountVerificationForm = () => {

    const [value,setvalue] = useState("")

    const handleSubmit = ()=> {
        console.log(value)
    }

  return (
    <div className='flex justify-center'>
       <div className='space-y-5 mt-10 w-full'>
          <div className='flex justify-between items-center'>
            <p>Email : </p>
            <p>codeWithNasir@gmail.com</p>

             <Dialog>
  <DialogTrigger>
    <Button className='border border-gray-400 bg-white text-black'>Sent OTP</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Enter Otp</DialogTitle>
    </DialogHeader>
    <div className='py-5 flex gap-10 justify-center items-center'>
         <InputOTP maxLength={6}
         value={value}
         onChange={(value) => setvalue(value)}
         >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
    <DialogClose>
        <Button className={'w-[10rem] border bg-white text-black'}
        onClick={handleSubmit}

        >
            submit
        </Button>
    </DialogClose>
    </div>
  </DialogContent>
</Dialog>

          </div>
       </div>
    </div>
  )
}

export default AccountVerificationForm
