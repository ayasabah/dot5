
const Pricing = () => {
  return (
    <div>
      <div className="p-4 flex justify-between bg-gray-100 " >
        <h2 className="font-bold">Company Name</h2>
        <nav className="flex gap-4 underline">
            <a href="#">Features</a>
            <a href="#">Enterprise</a>
            <a href="#">Support</a>
            <a href="#">Pricing</a>

        </nav>
      </div>
      <div className="p-4  ">
        <h1 className=" text-[50px]  flex justify-center ">Pricing</h1>
        <p className="text-xl flex justify-center text-center pt-2 text-gray-500"> Quickly build an effective pricing table for your potential customers with this Bootstrap example. Its built with default Bootstrap components and utilities with little customization.</p>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 p-4">
    <div  className="border border-gray-300 rounded-lg shadow-sm ">
  <div className="bg-gray-50 border-b border-gray-300 text-center py-2">
                <h2 className="text-2xl font-medium">
                  free
                </h2>
              </div>
               <div className="p-5 text-center">

                <h3 className="text-4xl font-semibold mb-5">
                 $0
                  <span className="text-gray-500 font-medium">
                   / mo
                  </span>
                </h3>       <ul className="text-base leading-7 text-gray-700 mb-6">
                  <li>10 user included</li>
                  <li>2 GB of storage</li>
                  <li>Email support</li>
                  <li>Help center access</li>
                </ul>
                 <button
                  className="w-full rounded-lg py-2 text-xl transition-colors text-blue-600 border border-blue-500 "
                >
                    Sign Up for free
                </button>
      </div>
                 
      </div>
    <div  className="border border-gray-300 rounded-lg shadow-sm ">
  <div className="bg-gray-50 border-b border-gray-300 text-center py-2">
                <h2 className="text-2xl font-medium">
                  Pro
                </h2>
              </div>
               <div className="p-5 text-center">

                <h3 className="text-4xl font-semibold mb-5">
                 $15
                  <span className="text-gray-500 font-medium">
                   / mo
                  </span>
                </h3>       <ul className="text-base leading-7 text-gray-700 mb-6">
                  <li>20 user included</li>
                  <li>10 GB of storage</li>
                  <li>Priority email support</li>
                  <li>Help center access</li>
                </ul>
                 <button
                  className="w-full rounded-lg py-2 text-xl transition-colors text-blue-600 border border-blue-500  bg-blue-600 text-white"
                >
                   Get Started
                </button>
      </div>
                 
      </div>
    <div  className="border border-gray-300 rounded-lg shadow-sm ">
  <div className="bg-gray-50 border-b border-gray-300 text-center py-2">
                <h2 className="text-2xl font-medium">
                  Enterprise
                </h2>
              </div>
               <div className="p-5 text-center">

                <h3 className="text-4xl font-semibold mb-5">
                 $29
                  <span className="text-gray-500 font-medium">
                   / mo
                  </span>
                </h3>       <ul className="text-base leading-7 text-gray-700 mb-6">
                  <li>30 user included</li>
                  <li>15 GB of storage</li>
                  <li>Phone and email support</li>
                  <li>Help center access</li>
                </ul>
                 <button
                  className="w-full rounded-lg py-2 text-xl transition-colors text-blue-600 border border-blue-500  bg-blue-600 text-white"
                >
                    Contact Us
                </button>
      </div>
                 
      </div>

      </div>
  
    </div>
  )
}

export default Pricing
