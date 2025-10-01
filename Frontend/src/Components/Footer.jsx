import React from 'react'
const Footer = () => {
  return (
   
  <fotter className="h-[80vh] w-[100%] border-2 border-red-800 bg-gray-200">
       <div className="h-[50vh] w-[80%] flex flex-col items-srt ml-[20vh]">
            <div className="flex gap-2 ">           
         <h1 className="text-gray-400 text-lg">Questions?</h1>
         <a className="text-gray-400 text-lg" class="links" href="/">Call -- 9571304616</a>
         </div>
         <br/>
         <div className="flex gap-[35vh]">
            <a  class="links" href="/">FAQ</a>
            <a  class="links" href="/">terms of use</a>
            <a  class="links" href="/">privacy</a>
            <a  class="links" href="/">Help center</a>
         </div>
          <br/>
         <div className="flex gap-[20vh]">
            <a  class="links" href="/">cookie preference</a>
            <a  class="links" href="/">cooperate information</a>
         </div>
         <br/>
         <div className="decoration-white">
            <select name="language" className="h-[5vh] w-[16vh] 
            border-2 border-white text-[white] bg-purple-500">
            <option value="english"  className="bg-blue-500" >English</option>
            <option value="hindi" className="bg-blue-500" >Hindi</option>
            </select>
        </div>
    </div>
    <p>@ 2025 zaptro store.  all rights reserved.</p>
        </fotter>
  )
}
export default Footer