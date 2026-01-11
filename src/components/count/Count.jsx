import React, { useState, useEffect } from 'react';
import { FaArrowRight } from "react-icons/fa";

const Count = ({ deadline = "2028 23:59:59" }) => {
  // টাইমারের স্টেট ম্যানেজমেন্ট
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    completed: false
  });
  useEffect(() => {
    // প্রতি সেকেন্ডে সময় কমানোর লজিক
    const timer = setInterval(() => {
      const target = new Date(deadline).getTime();
      const now = new Date().getTime();
      const distance = target - now;

      if (distance < 0) {
        setTimeLeft(prev => ({ ...prev, completed: true }));
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
          completed: false
        });
      }
    }, 1000);

    // মেমোরি লিক রোধ করতে ক্লিয়ার ইন্টারভাল
    return () => clearInterval(timer);
  }, [deadline]);

  if (timeLeft.completed) {
    return (
      <div className='py-10 bg-[#EDF2EE] text-center mb-20'>
        <h3 className='text-red-500 text-3xl font-bold'>
          Offer Not Available!
        </h3>
      </div>
    );
  }

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds }
  ];

  return (
    <section className="relative w-full bg-[#EDF2EE] flex items-center justify-center overflow-hidden min-h-[550px] py-16 lg:py-0 mb-20 lg:mb-24">
      <div className="container mx-auto px-4 flex items-center justify-center relative min-h-[550px]">
        
        {/* Left Image */}
        <div className="hidden lg:block absolute left-0 bottom-20 w-[300px] xl:w-[400px] z-10 transition-transform duration-700">
          <img
            src="/images/Vegetables.png"
            alt="Vegetables"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Center Content */}
        <div className="max-w-[800px] w-full flex flex-col items-center text-center z-20">
          <p className="text-[#00b207] text-[14px] font-bold uppercase tracking-[3px] mb-3">
            Best Deals
          </p>

          <h1 className="text-[#002603] text-[32px] sm:text-[45px] md:text-[56px] font-bold leading-[1.1] mb-8">
            Our Special Products <br />
            <span className="font-bold">Deal of the Month</span>
          </h1>

          {/* Countdown Display */}
          <div className="flex justify-center items-center mb-10">
            {timeUnits.map((item, index) => (
              <React.Fragment key={index}>
                <div className="group flex flex-col items-center">
                  <div className="flex flex-col items-center justify-center bg-white shadow-sm rounded-lg w-[70px] h-[85px] sm:w-[95px] sm:h-[110px] border border-gray-100 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:border-[#00b207]/30">
                    <h2 className="text-[#00b207] text-[26px] sm:text-[38px] font-bold leading-none transition-transform duration-300 group-hover:scale-110">
                      {String(item.value).padStart(2, '0')}
                    </h2>
                    <p className="uppercase text-[10px] sm:text-[12px] text-gray-400 mt-1 font-semibold tracking-wider">
                      {item.label}
                    </p>
                  </div>
                </div>

                {index < timeUnits.length - 1 && (
                  <span className="text-[#999] text-[20px] sm:text-[30px] font-bold px-1 sm:px-3 mb-6">
                    :
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Button */}
          <button className="bg-[#00b207] text-white px-10 py-4 rounded-full font-bold flex items-center gap-3 transition-all duration-300 shadow-lg hover:bg-[#009406] hover:shadow-[#00b207]/40 active:bg-transparent active:text-[#00b207] active:border-[#00b207] border border-transparent group">
            Shop now
            <FaArrowRight
              size={18}
              className="group-hover:translate-x-2 transition-transform duration-300"
            />
          </button>
        </div>

        {/* Right Image */}
        <div className="hidden lg:block absolute right-[-20px] bottom-0 w-[400px] xl:w-[500px] z-10">
          <img
            src="/images/Farmer.png"
            alt="Farmer"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Count;





