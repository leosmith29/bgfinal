import React, { useState } from 'react'
import FCT from "../assets/imgs/fctroadform.png"

const RegistrationForm = ({
    title = "Register",
    badgeText = "Enroll Now",
    backgroundImage = FCT,
    onSubmit = () => { },
    fields = [
        { name: 'name', placeholder: 'Name', type: 'text', required: true },
        { name: 'phone', placeholder: 'Phone Number', type: 'tel', required: true },
        { name: 'email', placeholder: 'Email', type: 'email', required: true }
    ],
    submitButtonText = "Register",
    className = ""
}) => {
    const [formData, setFormData] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleInputChange = (fieldName, value) => {
        setFormData(prev => ({
            ...prev,
            [fieldName]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            await onSubmit(formData)
        } catch (error) {
            console.error('Form submission error:', error)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section className={`w-full mt-20 mb-20 ${className}`}>
            <div className="w-full bg-[#137931] min-h-[553px] flex flex-col lg:flex-row justify-center">
                {/* Form Section */}
                <div className='flex flex-col h-full justify-center w-full lg:w-1/2 py-10 px-4 '>
                    <div className="bg-[#0B401B] text-white py-3 px-6 font-bold rounded-full max-w-[203px] flex justify-center items-center md:mb-8">
                        {badgeText}
                    </div>

                    <div className='max-w-[639px] mx-auto w-full h-full mt-28'>
                        <h1 className='text-white text-3xl md:text-4xl font-bold mb-8'>
                            {title}
                        </h1>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {fields.map((field) => (
                                <div key={field.name} className='w-full'>
                                    <input
                                        type={field.type}
                                        name={field.name}
                                        className="w-full p-4 rounded-[20px] bg-[#FFFFFFE5] outline-none focus:ring-2 focus:ring-[#0B401B] transition-all duration-300 placeholder-gray-500"
                                        placeholder={field.placeholder}
                                        value={formData[field.name] || ''}
                                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                                        required={field.required}
                                        disabled={isSubmitting}
                                    />
                                </div>
                            ))}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className='w-full h-[59px] flex items-center justify-center bg-[#C0FAD7E5] hover:bg-[#C0FAD7] rounded-[20px] font-semibold text-[#0B401B] transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed'
                            >
                                {isSubmitting ? 'Submitting...' : submitButtonText}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Image Section */}
                <div className='flex flex-col justify-center items-center w-full lg:w-1/2 h-full overflow-hidden relative'>
                    <img
                        src={backgroundImage}
                        alt="Registration background"
                        className='w-full h-full object-cover min-h-[400px]'
                    />
                    <div className='bg-[#32FF4A] rounded-[32px] p-4 absolute top-10 right-10 text-black font-bold text-center text-sm md:text-lg lg:text-xl'>
                        <h1 className='text-sm'>
                            23 registered so far
                        </h1>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default RegistrationForm

//  Example usage:

//  Basic usage with default settings
// <RegistrationForm onSubmit={(data) => console.log('Form data:', data)} />

//  Custom fields and settings
// const customFields = [
//     { name: 'firstName', placeholder: 'First Name', type: 'text', required: true },
//     { name: 'lastName', placeholder: 'Last Name', type: 'text', required: true },
//     { name: 'email', placeholder: 'Email Address', type: 'email', required: true },
//     { name: 'company', placeholder: 'Company (Optional)', type: 'text', required: false }
// ];

// <RegistrationForm
//     title="Join Our Newsletter"
//     badgeText="Subscribe Now"
//     fields={customFields}
//     submitButtonText="Subscribe"
//     onSubmit={async (data) => {
//          Handle form submission
//         console.log('Subscription data:', data)
//         await submitToAPI(data)
//     }}
// />