import MapAnalysis from "./MapAnalysis";
import Accordion from "./Accordion";
import FloorChartSelector from "./FloorChartSelector";
import GhedmatChartSelector from "./GhedmatChartSelector";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Button } from "./Button";
import { useState } from "react";
import { FaCity, FaLightbulb } from "react-icons/fa";
import { Landmark } from "lucide-react";

function PhysicalAnalysis() {
  const [selectedComponent, setSelectedComponent] = useState("ghemat");
  const [chartType, setChartType] = useState("bar");
  return (
    <section className="w-full  ">
      <motion.div
        className=" "
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="col-span-1 lg:grid grid-cols-6 lg:gap-4 md:col-span-1 h-full ">
          <div className="border col-span-3 bg-white/50 backdrop-blur-md rounded-2xl shadow-lg pb-6 sm:px-4 md:px-4 p-5 mt-3 ">
            <h3 className="text-3xl  w-full flex flex-row-reverse items-center text-right justify-end gap-2 font-modam font-extrabold text-[var(--text)] mb-4 leading-snug">
              بررسی کالبدی بافت شهری محله جمهوری
              <span className="">
                {" "}
                <FaCity size={28} />
              </span>
            </h3>
            <div className=" md:leading-loose  whitespace-pre-line lg:leading-loose   text-justify text-base ">
              <p className="font-modam text-base md:leading-loose lg:leading-loos text-gray-800 ">
                محله جمهوری{" "}
                <strong className="text-red-800">
                  دارای ساختاری مسکونی و کم‌ارتفاع
                </strong>{" "}
                است و بیشتر قطعات آن شامل ساختمان‌های یک تا دو طبقه‌اند. با این
                حال، در امتداد خیابان‌های اصلی مانند جمهوری و فردوسی،
                ساختمان‌های پنج تا هفت طبقه به چشم می‌خورد که بیانگر آغاز تحولی
                در ساختار کالبدی و تمایل به ساخت‌وساز متراکم‌تر است.
              </p>
            </div>
            {/* باکس ۲: واقعیت آماری */}
            <Accordion
              title={
                <span className="font-bold flex gap-2  text-base text-orange-800">
                  <Landmark size={22} className="text-orange-800" />
                  تحلیل کالبدی محله جمهوری – بافتی در حال تحول:
                </span>
              }
              content={
                <ul>
                  <li>
                    <strong className="text-red-800">
                      •میانگین قدمت املاک: ۱۹ سال :
                    </strong>{" "}
                    <br /> نشان‌دهندهٔ وجود بافت میان‌سال و آغاز موج نوسازی در
                    سال‌های اخیر. میانگین تعداد طبقات: ۲.۷ طبقه. <br />{" "}
                  </li>
                  <li>
                    <strong className="text-red-800">
                      • میانگین تعداد واحد در هر ساختمان: ۲.۷ واحد:
                    </strong>{" "}
                    <br />
                    ساخت‌وساز عمدتاً به‌صورت نیمه‌آپارتمانی و کم‌ارتفاع است، اما
                    در خیابان‌های اصلی به‌سمت ساخت عمودی حرکت کرده است.{" "}
                    <br />{" "}
                  </li>
                  <li>
                    <strong className="text-red-800">
                      • ۱۶۹ واحد نوساز + ۳۰۵ واحد با عمر متوسط (۵ تا ۱۵ سال) :
                    </strong>{" "}
                    <br />
                    نشانهٔ رونق ساخت‌وساز و جذب سرمایه‌گذاری. <br />{" "}
                  </li>
                  <li>
                    <strong className="text-red-800">
                      •۲۴ ملک غیرقابل سکونت + ۱۳ قطعه زمین بایر :
                    </strong>{" "}
                    <br />
                    فرصت مناسب برای نوسازی و پروژه‌های مشارکتی . <br />{" "}
                  </li>
                </ul>
              }
            />

            <p className="font-modam text-base md:leading-loose lg:leading-loose text-gray-800 ">
              محله جمهوری{" "}
              <strong className="text-red-800">ظرفیت بالایی برای نوسازی</strong>{" "}
              دارد. وجود زمین‌های بایر و ساختمان‌های فرسوده فرصت مناسبی برای
              توسعه ایجاد کرده و روند ساخت‌وساز جدید، نشانه‌ای از{" "}
              <strong className="text-green-800">
                حرکت به‌سوی نوسازی و بهبود
              </strong>{" "}
              چهره محله است.
            </p>
          </div>

          <motion.div
            className="flex- flex-col gap-3 border col-span-3  bg-white/50 backdrop-blur-md rounded-2xl shadow-lg mt-3  sm:px-4 md:px-4 "
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* دکمه‌ها و سلکت نوع نمودار */}
            <div className="flex flex-row justify-between gap-2 lg:max-w-[660px] mx-auto  px-4 sm:px-6 md:px-10 mt-5">
              {/* دکمه‌ها - در یک طرف */}
              <div className="flex gap-1 w-full ">
                {[
                  { label: "قدمت", value: "ghemat" },
                  { label: "طبقات", value: "tabaghat" },
                ].map((btn) => (
                  <Button
                    key={btn.value}
                    onClick={() => setSelectedComponent(btn.value)}
                    variant={
                      selectedComponent === btn.value ? "default" : "outline"
                    }
                    className="w-30 text-sm sm:text-base"
                  >
                    {btn.label}
                  </Button>
                ))}
              </div>

              {/* سلکت - در سمت دیگر */}
              <div className="w-full grid  justify-end">
                <select
                  value={chartType}
                  onChange={(e) => setChartType(e.target.value)}
                  className=" h-10 px-1 py-1 rounded-xl   self-end text-sm sm:text-base font-medium text-white bg-[var(--text)] hover:bg-[var(--sidebar)] transition"
                >
                  <option value="bar">نمودار میله‌ای</option>
                  <option value="line">نمودار خطی</option>
                  <option value="pie">نمودار دایره‌ای</option>
                </select>
              </div>
            </div>

            {/* نمایش نمودار انتخاب‌شده */}
            <div className="w-full lg:max-w-[600px] mx-auto ">
              {selectedComponent === "tabaghat" && (
                <FloorChartSelector chartType={chartType} />
              )}

              {selectedComponent === "ghemat" && (
                <GhedmatChartSelector chartType={chartType} />
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="col-span-1 md:col-span-2 shadow-md mt-3"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <MapAnalysis />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default PhysicalAnalysis;
