import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import React, { useEffect, useReducer } from 'react'
import PaymentDetailsForm from './PaymentDetailsForm'
import { useDispatch, useSelector } from 'react-redux'
import { getPaymentDetails } from '@/state/withdrawl/WithdrawlReducer'

const PaymentDetails = () => {

  const withdrawl = useSelector(store => store.withdrawl)
  const dispatch = useDispatch()

  const maskAccountNumber = (acc) => {
  if (!acc) return "";
  return "************" + acc.slice(-4);
};


  useEffect(() => {
    dispatch(getPaymentDetails({
      jwt: localStorage.getItem("jwt")
    }))
  },[])

  return (
    <div className='px-5 md:px-40'>
       <h1 className='text-3xl font-bold py-10'>Payment Details</h1>

      {withdrawl.paymentDetails? <Card>
        <CardHeader>
          <CardTitle>
            {withdrawl.paymentDetails.bankName}
          </CardTitle>
          <CardDescription>
            A/C No : 
            {maskAccountNumber(withdrawl.paymentDetails.accountNumber)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex items-center '>
            <p className='w-32'>A/C Holder</p>
            <p className='text-gray-400'> : {withdrawl.paymentDetails.accountHolderName}</p>
          </div>

          <div className='flex items-center '>
             <p className='w-32'>IFSC</p>
             <p className='text-gray-400'> : {withdrawl.paymentDetails.ifsc}</p>
          </div>
        </CardContent>
       </Card>:


       <Dialog>
  <DialogTrigger>
    <Button className='py-6 bg-gray-500 mt-4 cursor-pointer hover:bg-gray-600'>
      Add payment Details
    </Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Payment Details</DialogTitle>
    </DialogHeader>
    <PaymentDetailsForm />
  </DialogContent>
</Dialog>
}

    </div>
  )
}

export default PaymentDetails
