import { useState } from "react"
import StepOne from "./StepOne"
import StepFour from "./StepFour"
import StepTwo from "./StepTwo"
import StepThree from "./StepThree"


const MultiStepForm = () => {
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        job: "",
        years: ""
    })
    const nextStep = () => setStep(step + 1)
    const prevStep = () => setStep(step - 1)

     const resetForm = () => {
    setFormData({
        name: "",
        email: "",
        phone: "",
        job: "",
        years: ""
    });
    setStep(1);
  };


    return (
        <div className='h-120 w-[50rem] bg-white px-4 py-2  rounded-lg  flex  items-center flex-col'>
            <h1 className='text-4xl'>FormFlow📝</h1>
            <p className='text-gray-500 font-thin text-lg'>A seamless multi-step form experience.</p>
            <div className='h-[60%] w-[90%]  mt-10'>
                {step === 1 && (
                    <StepOne formData={formData}
                    setFormData={setFormData} 
                    nextStep={nextStep} />)}
                {step === 2 && (
                    <StepTwo
                        formData={formData}
                        setFormData={setFormData}
                        nextStep={nextStep}
                        prevStep={prevStep}
                    />
                )}

                {step === 3 && (
                    <StepThree
                        formData={formData}
                        prevStep={prevStep}
                          setFormData={setFormData}   
          nextStep={nextStep}
                    />
                )}
                {step === 4 && (
                    <StepFour
                        formData={formData}
                        prevStep={prevStep}
                        resetForm={resetForm}
                          
                    />
                )}

            </div>
        </div>
    )
}

export default MultiStepForm