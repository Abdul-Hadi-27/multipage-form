

const StepFour = ({prevStep,resetForm}) => {
  

   
  return (
<div className=' flex justify-center items-center flex-col'>
    <h2 className='text-4xl text-green-700 tracking-widest'>
     Step 4:  FINAL
    </h2>
    <div className='h-20  w-20 flex items-center justify-center mt-4 font-bold  border-green-500 border-4 rounded-full'>
        <i className="ri-check-fill text-5xl text-green-500 font-bold "></i>
    </div>
     <h2 className='text-4xl mt-4 tracking-widest'>
       Submission Successful!
    </h2>
    <p className='text-center text-gray-400 text-medium mt-2 font-medium'>Thank you for completing the form. Your information has been <br /> submitted successfully.</p>
     <div className='mt-10 flex justify-evenly  w-full'>
              
                <button onClick={resetForm}
                    className='bg-blue-500 text-lg px-4 tracking-wider py-2 rounded active:scale-95 text-white'>
                    Start Over<i className="ri-reset-right-line ml-2"></i>
                </button>

            </div>

</div>
  )
}

    // <button onClick={resetForm}>Start Over</button>
export default StepFour