// // "use client";
// // import { useState, useRef, useEffect } from "react";
// // import {
// //   X,
// //   Clock,
// //   CheckCircle2,
// //   Pencil,
// //   ChevronLeft,
// //   ChevronRight,
// //   ArrowRight,
// //   MonitorPlay,
// //   Handshake,
// //   Headset,
// //   Lightbulb,
// //   UserRound,
// //   Mail,
// //   BriefcaseBusiness,
// //   Phone,
// //   Calendar,
// //   ArrowLeft,
// //   Share2,
// // } from "lucide-react";
// // import styles from "./sidebar.module.css";

// // const BookingSidebar = ({ isOpen, onClose }) => {
// //   const [currentStep, setCurrentStep] = useState(1);
// //   const [formData, setFormData] = useState({
// //     firstName: "",
// //     lastName: "",
// //     email: "",
// //     phone: "",
// //     service: "",
// //     date: "",
// //     time: "",
// //   });
// //   const [editingField, setEditingField] = useState(null);
// //   const [currentMonth, setCurrentMonth] = useState(new Date());

// //   const sidebarRef = useRef(null);

// //   // Click outside handler
// //   useEffect(() => {
// //     const handleClickOutside = (event) => {
// //       if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
// //         onClose();
// //       }
// //     };

// //     const handleEscapeKey = (event) => {
// //       if (event.key === "Escape") {
// //         if (editingField) {
// //           setEditingField(null);
// //         } else {
// //           onClose();
// //         }
// //       }
// //     };

// //     if (isOpen) {
// //       document.addEventListener("mousedown", handleClickOutside);
// //       document.addEventListener("keydown", handleEscapeKey);
// //       document.body.style.overflow = "hidden";
// //     }

// //     return () => {
// //       document.removeEventListener("mousedown", handleClickOutside);
// //       document.removeEventListener("keydown", handleEscapeKey);
// //       document.body.style.overflow = "unset";
// //     };
// //   }, [isOpen, onClose, editingField]);

// //   const services = [
// //     "i11fleet Demo",
// //     "AI Powered Load Board",
// //     "Technical Support",
// //     "Custom Project",
// //   ];

// //   const timeSlots = [
// //     "09:00 AM",
// //     "10:00 AM",
// //     "11:00 AM",
// //     "12:00 PM",
// //     "01:00 PM",
// //     "02:00 PM",
// //     "03:00 PM",
// //     "04:00 PM",
// //     "05:00 PM",
// //   ];

// //   // Calendar functions
// //   const getDaysInMonth = (date) => {
// //     return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
// //   };

// //   const getFirstDayOfMonth = (date) => {
// //     return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
// //   };

// //   const generateCalendar = () => {
// //     const daysInMonth = getDaysInMonth(currentMonth);
// //     const firstDay = getFirstDayOfMonth(currentMonth);
// //     const calendar = [];

// //     // Add empty cells for days before the first day of the month
// //     for (let i = 0; i < firstDay; i++) {
// //       calendar.push(null);
// //     }

// //     // Add days of the month
// //     for (let i = 1; i <= daysInMonth; i++) {
// //       calendar.push(
// //         new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i)
// //       );
// //     }
// //     return calendar;
// //   };

// //   const handleDateSelect = (date) => {
// //     if (date) {
// //       // Create a new date in local timezone (prevent UTC shift)
// //       const localDate = new Date(
// //         date.getTime() - date.getTimezoneOffset() * 60000
// //       );
// //       const dateString = localDate.toISOString().split("T")[0];
// //       setFormData((prev) => ({ ...prev, date: dateString }));
// //     }
// //   };

// //   const navigateMonth = (direction) => {
// //     setCurrentMonth((prev) => {
// //       const newMonth = new Date(prev);
// //       if (direction === "prev") {
// //         newMonth.setMonth(prev.getMonth() - 1);
// //       } else {
// //         newMonth.setMonth(prev.getMonth() + 1);
// //       }
// //       return newMonth;
// //     });
// //   };

// //   const isToday = (date) => {
// //     if (!date) return false;
// //     const today = new Date();
// //     return date.toDateString() === today.toDateString();
// //   };

// //   const isSelected = (date) => {
// //     if (!date || !formData.date) return false;
// //     const localDate = new Date(
// //       date.getTime() - date.getTimezoneOffset() * 60000
// //     );
// //     return formData.date === localDate.toISOString().split("T")[0];
// //   };

// //   const isPastDate = (date) => {
// //     if (!date) return false;
// //     const today = new Date();
// //     today.setHours(0, 0, 0, 0);
// //     return date < today;
// //   };

// //   const handleInputChange = (field, value) => {
// //     setFormData((prev) => ({ ...prev, [field]: value }));
// //   };

// //   const nextStep = () => {
// //     if (currentStep < 5) setCurrentStep(currentStep + 1);
// //   };

// //   const prevStep = () => {
// //     if (currentStep > 1) setCurrentStep(currentStep - 1);
// //   };

// //   const handleSubmit = async () => {
// //     try {
// //       console.log("Booking data:", formData);
// //       nextStep();
// //     } catch (error) {
// //       console.error("Booking failed:", error);
// //     }
// //   };

// //   const resetForm = () => {
// //     setCurrentStep(1);
// //     setFormData({
// //       firstName: "",
// //       lastName: "",
// //       email: "",
// //       phone: "",
// //       service: "",
// //       date: "",
// //       time: "",
// //     });
// //     setEditingField(null);
// //     setCurrentMonth(new Date());
// //     onClose();
// //   };

// //   // Edit functionality for review step
// //   const startEdit = (field) => {
// //     setEditingField(field);
// //   };

// //   const handleFieldEdit = (field, value) => {
// //     setFormData((prev) => ({ ...prev, [field]: value }));
// //     setEditingField(null);
// //   };

// //   // Format date for display
// //   const formatDate = (dateString) => {
// //     if (!dateString) return "";
// //     const date = new Date(dateString);
// //     return date.toLocaleDateString("en-US", {
// //       weekday: "short",
// //       year: "numeric",
// //       month: "short",
// //       day: "numeric",
// //     });
// //   };

// //   const monthNames = [
// //     "January",
// //     "February",
// //     "March",
// //     "April",
// //     "May",
// //     "June",
// //     "July",
// //     "August",
// //     "September",
// //     "October",
// //     "November",
// //     "December",
// //   ];

// //   if (!isOpen) return null;

// //   return (
// //     <div className={styles.sidebarOverlay}>
// //       <div className={styles.bookingSidebar} ref={sidebarRef}>
// //         {/* Header */}
// //         <div className={styles.sidebarHeader}>
// //           <div className={styles.sidebarHeader1}>
// //             <h3>Book Appointment</h3>
// //             <p>It just takes 60 seconds</p>
// //           </div>
// //           <button
// //             onClick={onClose}
// //             className={styles.closeButton}
// //             aria-label="Close booking sidebar"
// //           >
// //             <X size={20} />
// //           </button>
// //         </div>

// //         {/* Progress Steps */}
// //         <div className={styles.progressSteps}>
// //           {[1, 2, 3, 4, 5].map((step) => (
// //             <div key={step} className={styles.stepContainer}>
// //               <div
// //                 className={`${styles.stepCircle} ${
// //                   currentStep >= step ? styles.active : ""
// //                 }`}
// //               >
// //                 {step}
// //               </div>
// //               {step < 5 && (
// //                 <div
// //                   className={`${styles.stepLine} ${
// //                     currentStep > step ? styles.active : ""
// //                   }`}
// //                 />
// //               )}
// //             </div>
// //           ))}
// //         </div>

// //         <div className={styles.sidebarContent}>
// //           {/* Step 1: Personal Information */}
// //           {currentStep === 1 && (
// //             <div className={styles.stepContent}>
// //               <div className={styles.stepHeader}>
// //                 <h4>Let's start with your details</h4>
// //                 <p>We'll use this information to confirm your appointment</p>
// //               </div>

// //               <div className={styles.formGrid}>
// //                 <div className={styles.formGroup}>
// //                   <label>First Name *</label>
// //                   <input
// //                     type="text"
// //                     value={formData.firstName}
// //                     onChange={(e) =>
// //                       handleInputChange("firstName", e.target.value)
// //                     }
// //                     placeholder="Enter your first name"
// //                   />
// //                 </div>

// //                 <div className={styles.formGroup}>
// //                   <label>Last Name *</label>
// //                   <input
// //                     type="text"
// //                     value={formData.lastName}
// //                     onChange={(e) =>
// //                       handleInputChange("lastName", e.target.value)
// //                     }
// //                     placeholder="Enter your last name"
// //                   />
// //                 </div>

// //                 <div className={styles.formGroup}>
// //                   <label>Email Address *</label>
// //                   <input
// //                     type="email"
// //                     value={formData.email}
// //                     onChange={(e) => handleInputChange("email", e.target.value)}
// //                     placeholder="Enter your email"
// //                   />
// //                 </div>

// //                 <div className={styles.formGroup}>
// //                   <label>Phone Number *</label>
// //                   <input
// //                     type="tel"
// //                     value={formData.phone}
// //                     onChange={(e) => handleInputChange("phone", e.target.value)}
// //                     placeholder="Enter your phone number"
// //                   />
// //                 </div>
// //               </div>

// //               <div className={styles.stepActions}>
// //                 <button
// //                   onClick={nextStep}
// //                   disabled={
// //                     !formData.firstName ||
// //                     !formData.lastName ||
// //                     !formData.email ||
// //                     !formData.phone
// //                   }
// //                   className={styles.primaryButton}
// //                 >
// //                   Continue
// //                   <ArrowRight />
// //                 </button>
// //               </div>
// //             </div>
// //           )}

// //           {/* Step 2: Service Selection */}
// //           {currentStep === 2 && (
// //             <div className={styles.stepContent}>
// //               <div className={styles.stepHeader}>
// //                 <h4>What brings you here?</h4>
// //                 <p>Select the service you're interested in</p>
// //               </div>

// //               <div className={styles.serviceOptions}>
// //                 {/* i11fleet Demo */}
// //                 <div
// //                   className={`${styles.serviceOption} ${
// //                     formData.service === "i11fleet Demo" ? styles.selected : ""
// //                   }`}
// //                   onClick={() => handleInputChange("service", "i11fleet Demo")}
// //                 >
// //                   <div className={styles.serviceContent}>
// //                     <div className={styles.serviceIcon}>
// //                       <MonitorPlay size={24} />
// //                     </div>
// //                     <div className={styles.serviceText}>
// //                       <div className={styles.serviceName}>i11fleet Demo</div>
// //                       <div className={styles.serviceDescription}>
// //                         See our products in action
// //                       </div>
// //                     </div>
// //                   </div>
// //                   {formData.service === "i11fleet Demo" && (
// //                     <CheckCircle2 size={20} />
// //                   )}
// //                 </div>

// //                 {/* AI Powered Load Board */}
// //                 <div
// //                   className={`${styles.serviceOption} ${
// //                     formData.service === "AI Powered Load Board"
// //                       ? styles.selected
// //                       : ""
// //                   }`}
// //                   onClick={() =>
// //                     handleInputChange("service", "AI Powered Load Board")
// //                   }
// //                 >
// //                   <div className={styles.serviceContent}>
// //                     <div className={styles.serviceIcon}>
// //                       <Handshake size={24} />
// //                     </div>
// //                     <div className={styles.serviceText}>
// //                       <div className={styles.serviceName}>
// //                         AI Powered Load Board
// //                       </div>
// //                       <div className={styles.serviceDescription}>
// //                         Explore collaboration opportunities
// //                       </div>
// //                     </div>
// //                   </div>
// //                   {formData.service === "AI Powered Load Board" && (
// //                     <CheckCircle2 size={20} />
// //                   )}
// //                 </div>

// //                 {/* Technical Support */}
// //                 <div
// //                   className={`${styles.serviceOption} ${
// //                     formData.service === "Technical Support"
// //                       ? styles.selected
// //                       : ""
// //                   }`}
// //                   onClick={() =>
// //                     handleInputChange("service", "Technical Support")
// //                   }
// //                 >
// //                   <div className={styles.serviceContent}>
// //                     <div className={styles.serviceIcon}>
// //                       <Headset size={24} />
// //                     </div>
// //                     <div className={styles.serviceText}>
// //                       <div className={styles.serviceName}>
// //                         Technical Support
// //                       </div>
// //                       <div className={styles.serviceDescription}>
// //                         Get help with technical issues
// //                       </div>
// //                     </div>
// //                   </div>
// //                   {formData.service === "Technical Support" && (
// //                     <CheckCircle2 size={20} />
// //                   )}
// //                 </div>

// //                 {/* Custom Project */}
// //                 <div
// //                   className={`${styles.serviceOption} ${
// //                     formData.service === "Custom Project" ? styles.selected : ""
// //                   }`}
// //                   onClick={() => handleInputChange("service", "Custom Project")}
// //                 >
// //                   <div className={styles.serviceContent}>
// //                     <div className={styles.serviceIcon}>
// //                       <Lightbulb size={24} />
// //                     </div>
// //                     <div className={styles.serviceText}>
// //                       <div className={styles.serviceName}>Custom Project</div>
// //                       <div className={styles.serviceDescription}>
// //                         Discuss your unique requirements
// //                       </div>
// //                     </div>
// //                   </div>
// //                   {formData.service === "Custom Project" && (
// //                     <CheckCircle2 size={20} />
// //                   )}
// //                 </div>
// //               </div>

// //               <div className={styles.stepActions}>
// //                 <button onClick={prevStep} className={styles.primaryButton}>
// //                   <ArrowLeft />
// //                   Back
// //                 </button>
// //                 <button
// //                   onClick={nextStep}
// //                   disabled={!formData.service}
// //                   className={styles.primaryButton}
// //                 >
// //                   Next
// //                   <ArrowRight />
// //                 </button>
// //               </div>
// //             </div>
// //           )}

// //           {/* Step 3: Date & Time Selection */}
// //           {currentStep === 3 && (
// //             <div className={styles.stepContent}>
// //               <div className={styles.stepHeader}>
// //                 <h4>Pick your perfect time</h4>
// //                 <p>Choose a date and time that works for you</p>
// //               </div>

// //               <div className={styles.dateTimeSelection}>
// //                 {/* Calendar Section */}
// //                 <label>Select Date *</label>
// //                 <div className={styles.calendarSection}>
// //                   <div className={styles.calendarHeader}>
// //                     <button
// //                       onClick={() => navigateMonth("prev")}
// //                       className={styles.calendarNavButton}
// //                     >
// //                       <ChevronLeft size={20} />
// //                     </button>
// //                     <h5>
// //                       {monthNames[currentMonth.getMonth()]}{" "}
// //                       {currentMonth.getFullYear()}
// //                     </h5>
// //                     <button
// //                       onClick={() => navigateMonth("next")}
// //                       className={styles.calendarNavButton}
// //                     >
// //                       <ChevronRight size={20} />
// //                     </button>
// //                   </div>

// //                   <div className={styles.calendarGrid}>
// //                     {/* Day headers */}
// //                     {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
// //                       (day) => (
// //                         <div key={day} className={styles.calendarDayHeader}>
// //                           {day}
// //                         </div>
// //                       )
// //                     )}

// //                     {/* Calendar days */}
// //                     {generateCalendar().map((date, index) => (
// //                       <button
// //                         key={index}
// //                         className={`${styles.calendarDay} ${
// //                           isSelected(date) ? styles.selectedDate : ""
// //                         } ${isToday(date) ? styles.today : ""} ${
// //                           isPastDate(date) ? styles.pastDate : ""
// //                         }`}
// //                         onClick={() =>
// //                           !isPastDate(date) && handleDateSelect(date)
// //                         }
// //                         disabled={isPastDate(date)}
// //                       >
// //                         {date ? date.getDate() : ""}
// //                       </button>
// //                     ))}
// //                   </div>
// //                 </div>

// //                 {/* Time Selection */}
// //                 <div className={styles.formGroup}>
// //                   <label>Select Time *</label>
// //                   <div className={styles.timeSlots}>
// //                     {timeSlots.map((time) => (
// //                       <button
// //                         key={time}
// //                         type="button"
// //                         className={`${styles.timeSlot} ${
// //                           formData.time === time ? styles.selectedTime : ""
// //                         }`}
// //                         onClick={() => handleInputChange("time", time)}
// //                       >
// //                         {time}
// //                       </button>
// //                     ))}
// //                   </div>
// //                 </div>
// //                 {formData.date && formData.time && (
// //                   <span className={styles.appointmentSummary}>
// //                     Appointment scheduled for{" "}
// //                     <strong>{formatDate(formData.date)}</strong> at{" "}
// //                     <strong>{formData.time}</strong>
// //                   </span>
// //                 )}
// //               </div>

// //               <div className={styles.stepActions}>
// //                 <button onClick={prevStep} className={styles.primaryButton}>
// //                   <ArrowLeft />
// //                   Back
// //                 </button>
// //                 <button
// //                   onClick={nextStep}
// //                   disabled={!formData.date || !formData.time}
// //                   className={styles.primaryButton}
// //                 >
// //                   Next
// //                   <ArrowRight />
// //                 </button>
// //               </div>
// //             </div>
// //           )}

// //           {/* Step 4: Review & Confirm */}
// //           {currentStep === 4 && (
// //             <div className={styles.stepContent}>
// //               <div className={styles.stepHeader}>
// //                 <h4>Review Appointment</h4>
// //                 <p>Double-check everything looks good before confirming</p>
// //               </div>

// //               <div className={styles.reviewDetails}>
// //                 {/* First Name */}
// //                 <div className={styles.detailRow}>
// //                   <div className={styles.iconLabelValue}>
// //                     <UserRound size={20} style={{ margin: "8px" }} />
// //                     <div
// //                       className={styles.labelValue}
// //                       style={{ display: "flex", flexDirection: "column" }}
// //                     >
// //                       <span className={styles.detailLabel}>First Name</span>
// //                       <div className={styles.detailValueContainer}>
// //                         {editingField === "firstName" ? (
// //                           <input
// //                             type="text"
// //                             value={formData.firstName}
// //                             onChange={(e) =>
// //                               handleFieldEdit("firstName", e.target.value)
// //                             }
// //                             className={styles.editInput}
// //                             onBlur={() => setEditingField(null)}
// //                             autoFocus
// //                           />
// //                         ) : (
// //                           <div className={styles.displayValueContainer}>
// //                             <span className={styles.detailValue}>
// //                               {formData.firstName}
// //                             </span>
// //                           </div>
// //                         )}
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div>
// //                     <button
// //                       onClick={() => startEdit("firstName")}
// //                       className={styles.editButton}
// //                     >
// //                       <Pencil size={16} />
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Last Name */}
// //                 <div className={styles.detailRow}>
// //                   <div className={styles.iconLabelValue}>
// //                     <UserRound size={20} style={{ margin: "8px" }} />
// //                     <div
// //                       className={styles.labelValue}
// //                       style={{ display: "flex", flexDirection: "column" }}
// //                     >
// //                       <span className={styles.detailLabel}>Last Name</span>
// //                       <div className={styles.detailValueContainer}>
// //                         {editingField === "lastName" ? (
// //                           <input
// //                             type="text"
// //                             value={formData.lastName}
// //                             onChange={(e) =>
// //                               handleFieldEdit("lastName", e.target.value)
// //                             }
// //                             className={styles.editInput}
// //                             onBlur={() => setEditingField(null)}
// //                             autoFocus
// //                           />
// //                         ) : (
// //                           <div className={styles.displayValueContainer}>
// //                             <span className={styles.detailValue}>
// //                               {formData.lastName}
// //                             </span>
// //                           </div>
// //                         )}
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div>
// //                     <button
// //                       onClick={() => startEdit("lastName")}
// //                       className={styles.editButton}
// //                     >
// //                       <Pencil size={16} />
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Email */}
// //                 <div className={styles.detailRow}>
// //                   <div className={styles.iconLabelValue}>
// //                     <Mail size={20} style={{ margin: "8px" }} />
// //                     <div
// //                       className={styles.labelValue}
// //                       style={{ display: "flex", flexDirection: "column" }}
// //                     >
// //                       <span className={styles.detailLabel}>Email</span>
// //                       <div className={styles.detailValueContainer}>
// //                         {editingField === "email" ? (
// //                           <input
// //                             type="email"
// //                             value={formData.email}
// //                             onChange={(e) =>
// //                               handleFieldEdit("email", e.target.value)
// //                             }
// //                             className={styles.editInput}
// //                             onBlur={() => setEditingField(null)}
// //                             autoFocus
// //                           />
// //                         ) : (
// //                           <div className={styles.displayValueContainer}>
// //                             <span className={styles.detailValue}>
// //                               {formData.email}
// //                             </span>
// //                           </div>
// //                         )}
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div>
// //                     <button
// //                       onClick={() => startEdit("email")}
// //                       className={styles.editButton}
// //                     >
// //                       <Pencil size={16} />
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Phone number */}
// //                 <div className={styles.detailRow}>
// //                   <div className={styles.iconLabelValue}>
// //                     <Phone size={20} style={{ margin: "8px" }} />
// //                     <div
// //                       className={styles.labelValue}
// //                       style={{ display: "flex", flexDirection: "column" }}
// //                     >
// //                       <span className={styles.detailLabel}>Phone No</span>
// //                       <div className={styles.detailValueContainer}>
// //                         {editingField === "phone" ? (
// //                           <input
// //                             type="phone"
// //                             value={formData.phone}
// //                             onChange={(e) =>
// //                               handleFieldEdit("phone", e.target.value)
// //                             }
// //                             className={styles.editInput}
// //                             onBlur={() => setEditingField(null)}
// //                             autoFocus
// //                           />
// //                         ) : (
// //                           <div className={styles.displayValueContainer}>
// //                             <span className={styles.detailValue}>
// //                               {formData.phone}
// //                             </span>
// //                           </div>
// //                         )}
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div>
// //                     <button
// //                       onClick={() => startEdit("phone")}
// //                       className={styles.editButton}
// //                     >
// //                       <Pencil size={16} />
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Service */}
// //                 <div className={styles.detailRow}>
// //                   <div className={styles.iconLabelValue}>
// //                     <BriefcaseBusiness size={20} style={{ margin: "8px" }} />
// //                     <div
// //                       className={styles.labelValue}
// //                       style={{ display: "flex", flexDirection: "column" }}
// //                     >
// //                       <span className={styles.detailLabel}>Service</span>
// //                       <div className={styles.detailValueContainer}>
// //                         {editingField === "service" ? (
// //                           <select
// //                             value={formData.service}
// //                             onChange={(e) =>
// //                               handleFieldEdit("service", e.target.value)
// //                             }
// //                             className={styles.serviceSelect}
// //                             onBlur={() => setEditingField(null)}
// //                             autoFocus
// //                           >
// //                             <option value="">Select a service</option>
// //                             {services.map((service) => (
// //                               <option key={service} value={service}>
// //                                 {service}
// //                               </option>
// //                             ))}
// //                           </select>
// //                         ) : (
// //                           <div className={styles.displayValueContainer}>
// //                             <span className={styles.detailValue}>
// //                               {formData.service}
// //                             </span>
// //                           </div>
// //                         )}
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div>
// //                     <button
// //                       onClick={() => startEdit("service")}
// //                       className={styles.editButton}
// //                     >
// //                       <Pencil size={16} />
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Date */}
// //                 <div className={styles.detailRow}>
// //                   <div className={styles.iconLabelValue}>
// //                     <Calendar size={20} style={{ margin: "8px" }} />
// //                     <div
// //                       className={styles.labelValue}
// //                       style={{ display: "flex", flexDirection: "column" }}
// //                     >
// //                       <span className={styles.detailLabel}>Date</span>
// //                       <div className={styles.detailValueContainer}>
// //                         {editingField === "date" ? (
// //                           <input
// //                             type="date"
// //                             value={formData.date}
// //                             onChange={(e) =>
// //                               handleFieldEdit("date", e.target.value)
// //                             }
// //                             className={styles.editInput}
// //                             onBlur={() => setEditingField(null)}
// //                             autoFocus
// //                           />
// //                         ) : (
// //                           <div className={styles.displayValueContainer}>
// //                             <span className={styles.detailValue}>
// //                               {formData.date}
// //                             </span>
// //                           </div>
// //                         )}
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div>
// //                     <button
// //                       onClick={() => startEdit("date")}
// //                       className={styles.editButton}
// //                     >
// //                       <Pencil size={16} />
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Time */}
// //                 <div className={styles.detailRow}>
// //                   <div className={styles.iconLabelValue}>
// //                     <Clock size={20} style={{ margin: "8px" }} />
// //                     <div
// //                       className={styles.labelValue}
// //                       style={{ display: "flex", flexDirection: "column" }}
// //                     >
// //                       <span className={styles.detailLabel}>Time</span>
// //                       <div className={styles.detailValueContainer}>
// //                         {editingField === "time" ? (
// //                           <select
// //                             value={formData.time}
// //                             onChange={(e) =>
// //                               handleFieldEdit("time", e.target.value)
// //                             }
// //                             className={styles.editInput}
// //                             onBlur={() => setEditingField(null)}
// //                             autoFocus
// //                           >
// //                             <option value="">Select a time</option>
// //                             {timeSlots.map((time) => (
// //                               <option key={time} value={time}>
// //                                 {time}
// //                               </option>
// //                             ))}
// //                           </select>
// //                         ) : (
// //                           <div className={styles.displayValueContainer}>
// //                             <span className={styles.detailValue}>
// //                               {formData.time}
// //                             </span>
// //                           </div>
// //                         )}
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div>
// //                     <button
// //                       onClick={() => startEdit("time")}
// //                       className={styles.editButton}
// //                     >
// //                       <Pencil size={16} />
// //                     </button>
// //                   </div>
// //                 </div>

// //                 <div
// //                   className={styles.detailRow}
// //                   style={{ background: "#2F88511A", marginTop: "2rem" }}
// //                 >
// //                   <div className={styles.iconLabelValue}>
// //                     <CheckCircle2
// //                       size={24}
// //                       style={{ margin: "8px", color: "#2F8851" }}
// //                     />
// //                     <div
// //                       className={styles.labelValue}
// //                       style={{ display: "flex", flexDirection: "column" }}
// //                     >
// //                       <span
// //                         className={styles.detailLabel}
// //                         style={{ fontSize: "12px", color: "#2F8851" }}
// //                       >
// //                         Almost there!
// //                       </span>
// //                       <div style={{ fontSize: "10px" }}>
// //                         You'll receive a confirmation email with calendar invite
// //                         and meeting details.
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className={styles.stepActions}>
// //                 <button onClick={prevStep} className={styles.primaryButton}>
// //                   <ArrowLeft />
// //                   Back
// //                 </button>
// //                 <button onClick={handleSubmit} className={styles.primaryButton}>
// //                   Confirm Booking
// //                   <CheckCircle2 />
// //                 </button>
// //               </div>
// //             </div>
// //           )}

// //           {/* Step 5: Success */}
// //           {currentStep === 5 && (
// //             <div className={styles.successContent}>
// //               {/* Animated Check Circle */}
// //               <div className={styles.animatedCheckContainer}>
// //                 <svg className={styles.animatedCheckmark} viewBox="0 0 52 52">
// //                   <circle
// //                     className={styles.animatedCheckCircle}
// //                     cx="26"
// //                     cy="26"
// //                     r="25"
// //                     fill="none"
// //                   />
// //                   <path
// //                     className={styles.animatedCheckCheck}
// //                     fill="none"
// //                     d="M14.1 27.2l7.1 7.2 16.7-16.8"
// //                   />
// //                 </svg>
// //               </div>

// //               <h3>You're All Set!</h3>
// //               <p>
// //                 Your appointment has been confirmed. We've sent the details to
// //                 your email.
// //               </p>

// //               <div className={styles.successActions}>
// //                 <div className={styles.detailRow} style={{ padding: "12px" }}>
// //                   <div className={styles.iconLabelValue}>
// //                     <Calendar size={24} style={{ margin: "8px" }} />
// //                     <div
// //                       className={styles.labelValue}
// //                       style={{ display: "flex", flexDirection: "column" }}
// //                     >
// //                       <span
// //                         className={styles.detailLabel}
// //                         style={{ fontSize: "12px", textAlign: "left" }}
// //                       >
// //                         When
// //                       </span>
// //                       <div style={{ fontSize: "8px" }}>
// //                         {formData.date && formData.time && (
// //                           <span
// //                             className={styles.appointmentSummary}
// //                             style={{
// //                               color: "#111111B2",
// //                               textAlign: "left",
// //                               margin: "0px",
// //                             }}
// //                           >
// //                             <p style={{ margin: "0px" }}>
// //                               {formatDate(formData.date)} at {formData.time}
// //                             </p>
// //                           </span>
// //                         )}
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>

// //                 <button
// //                   onClick={() => {
// //                     if (navigator.share) {
// //                       navigator.share({
// //                         title: "Appointment Confirmation",
// //                         text: `Your appointment with i11Labs is scheduled for ${formData.date} at ${formData.time}`,
// //                       });
// //                     } else {
// //                       navigator.clipboard.writeText(
// //                         `Appointment with i11Labs - ${formData.date} at ${formData.time}`
// //                       );
// //                       alert("Appointment details copied to clipboard!");
// //                     }
// //                   }}
// //                   className={styles.secondaryButton}
// //                 >
// //                   <Share2 size={20} style={{ marginRight: "1rem" }} />
// //                   Share Appointment
// //                 </button>

// //                 <button onClick={resetForm} className={styles.primaryButton}>
// //                   Done
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default BookingSidebar;



// "use client";
// import { useState, useRef, useEffect } from "react";
// import {
//   X,
//   Clock,
//   CheckCircle2,
//   Pencil,
//   ChevronLeft,
//   ChevronRight,
//   ArrowRight,
//   MonitorPlay,
//   Handshake,
//   Headset,
//   Lightbulb,
//   UserRound,
//   Mail,
//   BriefcaseBusiness,
//   Phone,
//   Calendar,
//   ArrowLeft,
//   Share2,
// } from "lucide-react";
// import styles from "./sidebar.module.css";

// const BookingSidebar = ({ isOpen, onClose }) => {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     service: "",
//     date: "",
//     time: "",
//   });
//   const [formErrors, setFormErrors] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [editingField, setEditingField] = useState(null);
//   const [currentMonth, setCurrentMonth] = useState(new Date());

//   const sidebarRef = useRef(null);

//   // Validation functions
//   const validateEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const validatePhone = (phone) => {
//     const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
//     return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
//   };

//   const validateName = (name) => {
//     return name.trim().length >= 2;
//   };

//   // Validate individual field
//   const validateField = (field, value) => {
//     let error = "";

//     switch (field) {
//       case "firstName":
//       case "lastName":
//         if (!value.trim()) {
//           error = "This field is required";
//         } else if (!validateName(value)) {
//           error = "Must be at least 2 characters long";
//         }
//         break;
//       case "email":
//         if (!value.trim()) {
//           error = "Email is required";
//         } else if (!validateEmail(value)) {
//           error = "Please enter a valid email address";
//         }
//         break;
//       case "phone":
//         if (!value.trim()) {
//           error = "Phone number is required";
//         } else if (!validatePhone(value)) {
//           error = "Please enter a valid phone number";
//         }
//         break;
//       default:
//         break;
//     }

//     return error;
//   };

//   // Validate all personal information fields
//   const validatePersonalInfo = () => {
//     const errors = {
//       firstName: validateField("firstName", formData.firstName),
//       lastName: validateField("lastName", formData.lastName),
//       email: validateField("email", formData.email),
//       phone: validateField("phone", formData.phone),
//     };

//     setFormErrors(errors);

//     // Check if all fields are valid (no errors)
//     return !Object.values(errors).some(error => error !== "");
//   };

//   // Handle input change with validation
//   const handleInputChange = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
    
//     // Clear error when user starts typing
//     if (formErrors[field]) {
//       setFormErrors((prev) => ({
//         ...prev,
//         [field]: "",
//       }));
//     }
//   };

//   // Handle blur event for validation
//   const handleInputBlur = (field, value) => {
//     const error = validateField(field, value);
//     setFormErrors((prev) => ({
//       ...prev,
//       [field]: error,
//     }));
//   };

//   // Click outside handler
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
//         onClose();
//       }
//     };

//     const handleEscapeKey = (event) => {
//       if (event.key === "Escape") {
//         if (editingField) {
//           setEditingField(null);
//         } else {
//           onClose();
//         }
//       }
//     };

//     if (isOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//       document.addEventListener("keydown", handleEscapeKey);
//       document.body.style.overflow = "hidden";
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("keydown", handleEscapeKey);
//       document.body.style.overflow = "unset";
//     };
//   }, [isOpen, onClose, editingField]);

//   const services = [
//     "i11fleet Demo",
//     "AI Powered Load Board",
//     "Technical Support",
//     "Custom Project",
//   ];

//   const timeSlots = [
//     "09:00 AM",
//     "10:00 AM",
//     "11:00 AM",
//     "12:00 PM",
//     "01:00 PM",
//     "02:00 PM",
//     "03:00 PM",
//     "04:00 PM",
//     "05:00 PM",
//   ];

//   // Calendar functions
//   const getDaysInMonth = (date) => {
//     return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
//   };

//   const getFirstDayOfMonth = (date) => {
//     return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
//   };

//   const generateCalendar = () => {
//     const daysInMonth = getDaysInMonth(currentMonth);
//     const firstDay = getFirstDayOfMonth(currentMonth);
//     const calendar = [];

//     // Add empty cells for days before the first day of the month
//     for (let i = 0; i < firstDay; i++) {
//       calendar.push(null);
//     }

//     // Add days of the month
//     for (let i = 1; i <= daysInMonth; i++) {
//       calendar.push(
//         new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i)
//       );
//     }
//     return calendar;
//   };

//   const handleDateSelect = (date) => {
//     if (date) {
//       // Create a new date in local timezone (prevent UTC shift)
//       const localDate = new Date(
//         date.getTime() - date.getTimezoneOffset() * 60000
//       );
//       const dateString = localDate.toISOString().split("T")[0];
//       setFormData((prev) => ({ ...prev, date: dateString }));
//     }
//   };

//   const navigateMonth = (direction) => {
//     setCurrentMonth((prev) => {
//       const newMonth = new Date(prev);
//       if (direction === "prev") {
//         newMonth.setMonth(prev.getMonth() - 1);
//       } else {
//         newMonth.setMonth(prev.getMonth() + 1);
//       }
//       return newMonth;
//     });
//   };

//   const isToday = (date) => {
//     if (!date) return false;
//     const today = new Date();
//     return date.toDateString() === today.toDateString();
//   };

//   const isSelected = (date) => {
//     if (!date || !formData.date) return false;
//     const localDate = new Date(
//       date.getTime() - date.getTimezoneOffset() * 60000
//     );
//     return formData.date === localDate.toISOString().split("T")[0];
//   };

//   const isPastDate = (date) => {
//     if (!date) return false;
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     return date < today;
//   };

//   const nextStep = () => {
//     if (currentStep === 1) {
//       // Validate personal information before proceeding
//       if (!validatePersonalInfo()) {
//         return;
//       }
//     }
    
//     if (currentStep < 5) setCurrentStep(currentStep + 1);
//   };

//   const prevStep = () => {
//     if (currentStep > 1) setCurrentStep(currentStep - 1);
//   };

//   const handleSubmit = async () => {
//     try {
//       setIsSubmitting(true);
      
//       // Final validation before submission
//       if (!validatePersonalInfo()) {
//         setCurrentStep(1); // Go back to personal info step to show errors
//         setIsSubmitting(false);
//         return;
//       }

//       // Prepare the data for API
//       const bookingData = {
//         firstName: formData.firstName.trim(),
//         lastName: formData.lastName.trim(),
//         email: formData.email.trim(),
//         phone: formData.phone.trim(),
//         service: formData.service,
//         date: formData.date,
//         time: formData.time,
//         timestamp: new Date().toISOString(),
//       };

//       // Send data to API
//       const response = await fetch("http://localhost:5002/api/emailService/i11appointment", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(bookingData),
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const result = await response.json();
//       console.log("Booking successful:", result);
      
//       // Proceed to success step
//       nextStep();
//     } catch (error) {
//       console.error("Booking failed:", error);
//       // You might want to show an error message to the user here
//       alert("There was an error booking your appointment. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const resetForm = () => {
//     setCurrentStep(1);
//     setFormData({
//       firstName: "",
//       lastName: "",
//       email: "",
//       phone: "",
//       service: "",
//       date: "",
//       time: "",
//     });
//     setFormErrors({
//       firstName: "",
//       lastName: "",
//       email: "",
//       phone: "",
//     });
//     setEditingField(null);
//     setCurrentMonth(new Date());
//     setIsSubmitting(false);
//     onClose();
//   };

//   // Edit functionality for review step
//   const startEdit = (field) => {
//     setEditingField(field);
//   };

//   const handleFieldEdit = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
    
//     // Validate the field when editing in review step
//     if (["firstName", "lastName", "email", "phone"].includes(field)) {
//       const error = validateField(field, value);
//       setFormErrors((prev) => ({
//         ...prev,
//         [field]: error,
//       }));
//     }
    
//     setEditingField(null);
//   };

//   // Format date for display
//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       weekday: "short",
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   const monthNames = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December",
//   ];

//   if (!isOpen) return null;

//   return (
//     <div className={styles.sidebarOverlay}>
//       <div className={styles.bookingSidebar} ref={sidebarRef}>
//         {/* Header */}
//         <div className={styles.sidebarHeader}>
//           <div className={styles.sidebarHeader1}>
//             <h3>Book Appointment</h3>
//             <p>It just takes 60 seconds</p>
//           </div>
//           <button
//             onClick={onClose}
//             className={styles.closeButton}
//             aria-label="Close booking sidebar"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Progress Steps */}
//         <div className={styles.progressSteps}>
//           {[1, 2, 3, 4, 5].map((step) => (
//             <div key={step} className={styles.stepContainer}>
//               <div
//                 className={`${styles.stepCircle} ${
//                   currentStep >= step ? styles.active : ""
//                 }`}
//               >
//                 {step}
//               </div>
//               {step < 5 && (
//                 <div
//                   className={`${styles.stepLine} ${
//                     currentStep > step ? styles.active : ""
//                   }`}
//                 />
//               )}
//             </div>
//           ))}
//         </div>

//         <div className={styles.sidebarContent}>
//           {/* Step 1: Personal Information */}
//           {currentStep === 1 && (
//             <div className={styles.stepContent}>
//               <div className={styles.stepHeader}>
//                 <h4>Let's start with your details</h4>
//                 <p>We'll use this information to confirm your appointment</p>
//               </div>

//               <div className={styles.formGrid}>
//                 <div className={styles.formGroup}>
//                   <label>First Name *</label>
//                   <input
//                     type="text"
//                     value={formData.firstName}
//                     onChange={(e) =>
//                       handleInputChange("firstName", e.target.value)
//                     }
//                     onBlur={(e) => handleInputBlur("firstName", e.target.value)}
//                     placeholder="Enter your first name"
//                     className={formErrors.firstName ? styles.inputError : ""}
//                   />
//                   {formErrors.firstName && (
//                     <span className={styles.errorText}>{formErrors.firstName}</span>
//                   )}
//                 </div>

//                 <div className={styles.formGroup}>
//                   <label>Last Name *</label>
//                   <input
//                     type="text"
//                     value={formData.lastName}
//                     onChange={(e) =>
//                       handleInputChange("lastName", e.target.value)
//                     }
//                     onBlur={(e) => handleInputBlur("lastName", e.target.value)}
//                     placeholder="Enter your last name"
//                     className={formErrors.lastName ? styles.inputError : ""}
//                   />
//                   {formErrors.lastName && (
//                     <span className={styles.errorText}>{formErrors.lastName}</span>
//                   )}
//                 </div>

//                 <div className={styles.formGroup}>
//                   <label>Email Address *</label>
//                   <input
//                     type="email"
//                     value={formData.email}
//                     onChange={(e) => handleInputChange("email", e.target.value)}
//                     onBlur={(e) => handleInputBlur("email", e.target.value)}
//                     placeholder="Enter your email"
//                     className={formErrors.email ? styles.inputError : ""}
//                   />
//                   {formErrors.email && (
//                     <span className={styles.errorText}>{formErrors.email}</span>
//                   )}
//                 </div>

//                 <div className={styles.formGroup}>
//                   <label>Phone Number *</label>
//                   <input
//                     type="tel"
//                     value={formData.phone}
//                     onChange={(e) => handleInputChange("phone", e.target.value)}
//                     onBlur={(e) => handleInputBlur("phone", e.target.value)}
//                     placeholder="Enter your phone number"
//                     className={formErrors.phone ? styles.inputError : ""}
//                   />
//                   {formErrors.phone && (
//                     <span className={styles.errorText}>{formErrors.phone}</span>
//                   )}
//                 </div>
//               </div>

//               <div className={styles.stepActions}>
//                 <button
//                   onClick={nextStep}
//                   disabled={
//                     !formData.firstName ||
//                     !formData.lastName ||
//                     !formData.email ||
//                     !formData.phone ||
//                     Object.values(formErrors).some(error => error !== "")
//                   }
//                   className={styles.primaryButton}
//                 >
//                   Continue
//                   <ArrowRight />
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Step 2: Service Selection */}
//           {currentStep === 2 && (
//             <div className={styles.stepContent}>
//               <div className={styles.stepHeader}>
//                 <h4>What brings you here?</h4>
//                 <p>Select the service you're interested in</p>
//               </div>

//               <div className={styles.serviceOptions}>
//                 {/* i11fleet Demo */}
//                 <div
//                   className={`${styles.serviceOption} ${
//                     formData.service === "i11fleet Demo" ? styles.selected : ""
//                   }`}
//                   onClick={() => handleInputChange("service", "i11fleet Demo")}
//                 >
//                   <div className={styles.serviceContent}>
//                     <div className={styles.serviceIcon}>
//                       <MonitorPlay size={24} />
//                     </div>
//                     <div className={styles.serviceText}>
//                       <div className={styles.serviceName}>i11fleet Demo</div>
//                       <div className={styles.serviceDescription}>
//                         See our products in action
//                       </div>
//                     </div>
//                   </div>
//                   {formData.service === "i11fleet Demo" && (
//                     <CheckCircle2 size={20} />
//                   )}
//                 </div>

//                 {/* AI Powered Load Board */}
//                 <div
//                   className={`${styles.serviceOption} ${
//                     formData.service === "AI Powered Load Board"
//                       ? styles.selected
//                       : ""
//                   }`}
//                   onClick={() =>
//                     handleInputChange("service", "AI Powered Load Board")
//                   }
//                 >
//                   <div className={styles.serviceContent}>
//                     <div className={styles.serviceIcon}>
//                       <Handshake size={24} />
//                     </div>
//                     <div className={styles.serviceText}>
//                       <div className={styles.serviceName}>
//                         AI Powered Load Board
//                       </div>
//                       <div className={styles.serviceDescription}>
//                         Explore collaboration opportunities
//                       </div>
//                     </div>
//                   </div>
//                   {formData.service === "AI Powered Load Board" && (
//                     <CheckCircle2 size={20} />
//                   )}
//                 </div>

//                 {/* Technical Support */}
//                 <div
//                   className={`${styles.serviceOption} ${
//                     formData.service === "Technical Support"
//                       ? styles.selected
//                       : ""
//                   }`}
//                   onClick={() =>
//                     handleInputChange("service", "Technical Support")
//                   }
//                 >
//                   <div className={styles.serviceContent}>
//                     <div className={styles.serviceIcon}>
//                       <Headset size={24} />
//                     </div>
//                     <div className={styles.serviceText}>
//                       <div className={styles.serviceName}>
//                         Technical Support
//                       </div>
//                       <div className={styles.serviceDescription}>
//                         Get help with technical issues
//                       </div>
//                     </div>
//                   </div>
//                   {formData.service === "Technical Support" && (
//                     <CheckCircle2 size={20} />
//                   )}
//                 </div>

//                 {/* Custom Project */}
//                 <div
//                   className={`${styles.serviceOption} ${
//                     formData.service === "Custom Project" ? styles.selected : ""
//                   }`}
//                   onClick={() => handleInputChange("service", "Custom Project")}
//                 >
//                   <div className={styles.serviceContent}>
//                     <div className={styles.serviceIcon}>
//                       <Lightbulb size={24} />
//                     </div>
//                     <div className={styles.serviceText}>
//                       <div className={styles.serviceName}>Custom Project</div>
//                       <div className={styles.serviceDescription}>
//                         Discuss your unique requirements
//                       </div>
//                     </div>
//                   </div>
//                   {formData.service === "Custom Project" && (
//                     <CheckCircle2 size={20} />
//                   )}
//                 </div>
//               </div>

//               <div className={styles.stepActions}>
//                 <button onClick={prevStep} className={styles.primaryButton}>
//                   <ArrowLeft />
//                   Back
//                 </button>
//                 <button
//                   onClick={nextStep}
//                   disabled={!formData.service}
//                   className={styles.primaryButton}
//                 >
//                   Next
//                   <ArrowRight />
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Step 3: Date & Time Selection */}
//           {currentStep === 3 && (
//             <div className={styles.stepContent}>
//               <div className={styles.stepHeader}>
//                 <h4>Pick your perfect time</h4>
//                 <p>Choose a date and time that works for you</p>
//               </div>

//               <div className={styles.dateTimeSelection}>
//                 {/* Calendar Section */}
//                 <label>Select Date *</label>
//                 <div className={styles.calendarSection}>
//                   <div className={styles.calendarHeader}>
//                     <button
//                       onClick={() => navigateMonth("prev")}
//                       className={styles.calendarNavButton}
//                     >
//                       <ChevronLeft size={20} />
//                     </button>
//                     <h5>
//                       {monthNames[currentMonth.getMonth()]}{" "}
//                       {currentMonth.getFullYear()}
//                     </h5>
//                     <button
//                       onClick={() => navigateMonth("next")}
//                       className={styles.calendarNavButton}
//                     >
//                       <ChevronRight size={20} />
//                     </button>
//                   </div>

//                   <div className={styles.calendarGrid}>
//                     {/* Day headers */}
//                     {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
//                       (day) => (
//                         <div key={day} className={styles.calendarDayHeader}>
//                           {day}
//                         </div>
//                       )
//                     )}

//                     {/* Calendar days */}
//                     {generateCalendar().map((date, index) => (
//                       <button
//                         key={index}
//                         className={`${styles.calendarDay} ${
//                           isSelected(date) ? styles.selectedDate : ""
//                         } ${isToday(date) ? styles.today : ""} ${
//                           isPastDate(date) ? styles.pastDate : ""
//                         }`}
//                         onClick={() =>
//                           !isPastDate(date) && handleDateSelect(date)
//                         }
//                         disabled={isPastDate(date)}
//                       >
//                         {date ? date.getDate() : ""}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Time Selection */}
//                 <div className={styles.formGroup}>
//                   <label>Select Time *</label>
//                   <div className={styles.timeSlots}>
//                     {timeSlots.map((time) => (
//                       <button
//                         key={time}
//                         type="button"
//                         className={`${styles.timeSlot} ${
//                           formData.time === time ? styles.selectedTime : ""
//                         }`}
//                         onClick={() => handleInputChange("time", time)}
//                       >
//                         {time}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//                 {formData.date && formData.time && (
//                   <span className={styles.appointmentSummary}>
//                     Appointment scheduled for{" "}
//                     <strong>{formatDate(formData.date)}</strong> at{" "}
//                     <strong>{formData.time}</strong>
//                   </span>
//                 )}
//               </div>

//               <div className={styles.stepActions}>
//                 <button onClick={prevStep} className={styles.primaryButton}>
//                   <ArrowLeft />
//                   Back
//                 </button>
//                 <button
//                   onClick={nextStep}
//                   disabled={!formData.date || !formData.time}
//                   className={styles.primaryButton}
//                 >
//                   Next
//                   <ArrowRight />
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Step 4: Review & Confirm */}
//           {currentStep === 4 && (
//             <div className={styles.stepContent}>
//               <div className={styles.stepHeader}>
//                 <h4>Review Appointment</h4>
//                 <p>Double-check everything looks good before confirming</p>
//               </div>

//               <div className={styles.reviewDetails}>
//                 {/* First Name */}
//                 <div className={styles.detailRow}>
//                   <div className={styles.iconLabelValue}>
//                     <UserRound size={20} style={{ margin: "8px" }} />
//                     <div
//                       className={styles.labelValue}
//                       style={{ display: "flex", flexDirection: "column" }}
//                     >
//                       <span className={styles.detailLabel}>First Name</span>
//                       <div className={styles.detailValueContainer}>
//                         {editingField === "firstName" ? (
//                           <div>
//                             <input
//                               type="text"
//                               value={formData.firstName}
//                               onChange={(e) =>
//                                 handleFieldEdit("firstName", e.target.value)
//                               }
//                               className={`${styles.editInput} ${
//                                 formErrors.firstName ? styles.inputError : ""
//                               }`}
//                               onBlur={() => setEditingField(null)}
//                               autoFocus
//                             />
//                             {formErrors.firstName && (
//                               <span className={styles.errorText}>{formErrors.firstName}</span>
//                             )}
//                           </div>
//                         ) : (
//                           <div className={styles.displayValueContainer}>
//                             <span className={styles.detailValue}>
//                               {formData.firstName}
//                             </span>
//                             {formErrors.firstName && (
//                               <span className={styles.errorText}>{formErrors.firstName}</span>
//                             )}
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div>
//                     <button
//                       onClick={() => startEdit("firstName")}
//                       className={styles.editButton}
//                     >
//                       <Pencil size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Last Name */}
//                 <div className={styles.detailRow}>
//                   <div className={styles.iconLabelValue}>
//                     <UserRound size={20} style={{ margin: "8px" }} />
//                     <div
//                       className={styles.labelValue}
//                       style={{ display: "flex", flexDirection: "column" }}
//                     >
//                       <span className={styles.detailLabel}>Last Name</span>
//                       <div className={styles.detailValueContainer}>
//                         {editingField === "lastName" ? (
//                           <div>
//                             <input
//                               type="text"
//                               value={formData.lastName}
//                               onChange={(e) =>
//                                 handleFieldEdit("lastName", e.target.value)
//                               }
//                               className={`${styles.editInput} ${
//                                 formErrors.lastName ? styles.inputError : ""
//                               }`}
//                               onBlur={() => setEditingField(null)}
//                               autoFocus
//                             />
//                             {formErrors.lastName && (
//                               <span className={styles.errorText}>{formErrors.lastName}</span>
//                             )}
//                           </div>
//                         ) : (
//                           <div className={styles.displayValueContainer}>
//                             <span className={styles.detailValue}>
//                               {formData.lastName}
//                             </span>
//                             {formErrors.lastName && (
//                               <span className={styles.errorText}>{formErrors.lastName}</span>
//                             )}
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div>
//                     <button
//                       onClick={() => startEdit("lastName")}
//                       className={styles.editButton}
//                     >
//                       <Pencil size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Email */}
//                 <div className={styles.detailRow}>
//                   <div className={styles.iconLabelValue}>
//                     <Mail size={20} style={{ margin: "8px" }} />
//                     <div
//                       className={styles.labelValue}
//                       style={{ display: "flex", flexDirection: "column" }}
//                     >
//                       <span className={styles.detailLabel}>Email</span>
//                       <div className={styles.detailValueContainer}>
//                         {editingField === "email" ? (
//                           <div>
//                             <input
//                               type="email"
//                               value={formData.email}
//                               onChange={(e) =>
//                                 handleFieldEdit("email", e.target.value)
//                               }
//                               className={`${styles.editInput} ${
//                                 formErrors.email ? styles.inputError : ""
//                               }`}
//                               onBlur={() => setEditingField(null)}
//                               autoFocus
//                             />
//                             {formErrors.email && (
//                               <span className={styles.errorText}>{formErrors.email}</span>
//                             )}
//                           </div>
//                         ) : (
//                           <div className={styles.displayValueContainer}>
//                             <span className={styles.detailValue}>
//                               {formData.email}
//                             </span>
//                             {formErrors.email && (
//                               <span className={styles.errorText}>{formErrors.email}</span>
//                             )}
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div>
//                     <button
//                       onClick={() => startEdit("email")}
//                       className={styles.editButton}
//                     >
//                       <Pencil size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Phone number */}
//                 <div className={styles.detailRow}>
//                   <div className={styles.iconLabelValue}>
//                     <Phone size={20} style={{ margin: "8px" }} />
//                     <div
//                       className={styles.labelValue}
//                       style={{ display: "flex", flexDirection: "column" }}
//                     >
//                       <span className={styles.detailLabel}>Phone No</span>
//                       <div className={styles.detailValueContainer}>
//                         {editingField === "phone" ? (
//                           <div>
//                             <input
//                               type="tel"
//                               value={formData.phone}
//                               onChange={(e) =>
//                                 handleFieldEdit("phone", e.target.value)
//                               }
//                               className={`${styles.editInput} ${
//                                 formErrors.phone ? styles.inputError : ""
//                               }`}
//                               onBlur={() => setEditingField(null)}
//                               autoFocus
//                             />
//                             {formErrors.phone && (
//                               <span className={styles.errorText}>{formErrors.phone}</span>
//                             )}
//                           </div>
//                         ) : (
//                           <div className={styles.displayValueContainer}>
//                             <span className={styles.detailValue}>
//                               {formData.phone}
//                             </span>
//                             {formErrors.phone && (
//                               <span className={styles.errorText}>{formErrors.phone}</span>
//                             )}
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div>
//                     <button
//                       onClick={() => startEdit("phone")}
//                       className={styles.editButton}
//                     >
//                       <Pencil size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Service */}
//                 <div className={styles.detailRow}>
//                   <div className={styles.iconLabelValue}>
//                     <BriefcaseBusiness size={20} style={{ margin: "8px" }} />
//                     <div
//                       className={styles.labelValue}
//                       style={{ display: "flex", flexDirection: "column" }}
//                     >
//                       <span className={styles.detailLabel}>Service</span>
//                       <div className={styles.detailValueContainer}>
//                         {editingField === "service" ? (
//                           <select
//                             value={formData.service}
//                             onChange={(e) =>
//                               handleFieldEdit("service", e.target.value)
//                             }
//                             className={styles.serviceSelect}
//                             onBlur={() => setEditingField(null)}
//                             autoFocus
//                           >
//                             <option value="">Select a service</option>
//                             {services.map((service) => (
//                               <option key={service} value={service}>
//                                 {service}
//                               </option>
//                             ))}
//                           </select>
//                         ) : (
//                           <div className={styles.displayValueContainer}>
//                             <span className={styles.detailValue}>
//                               {formData.service}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div>
//                     <button
//                       onClick={() => startEdit("service")}
//                       className={styles.editButton}
//                     >
//                       <Pencil size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Date */}
//                 <div className={styles.detailRow}>
//                   <div className={styles.iconLabelValue}>
//                     <Calendar size={20} style={{ margin: "8px" }} />
//                     <div
//                       className={styles.labelValue}
//                       style={{ display: "flex", flexDirection: "column" }}
//                     >
//                       <span className={styles.detailLabel}>Date</span>
//                       <div className={styles.detailValueContainer}>
//                         {editingField === "date" ? (
//                           <input
//                             type="date"
//                             value={formData.date}
//                             onChange={(e) =>
//                               handleFieldEdit("date", e.target.value)
//                             }
//                             className={styles.editInput}
//                             onBlur={() => setEditingField(null)}
//                             autoFocus
//                           />
//                         ) : (
//                           <div className={styles.displayValueContainer}>
//                             <span className={styles.detailValue}>
//                               {formatDate(formData.date)}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div>
//                     <button
//                       onClick={() => startEdit("date")}
//                       className={styles.editButton}
//                     >
//                       <Pencil size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Time */}
//                 <div className={styles.detailRow}>
//                   <div className={styles.iconLabelValue}>
//                     <Clock size={20} style={{ margin: "8px" }} />
//                     <div
//                       className={styles.labelValue}
//                       style={{ display: "flex", flexDirection: "column" }}
//                     >
//                       <span className={styles.detailLabel}>Time</span>
//                       <div className={styles.detailValueContainer}>
//                         {editingField === "time" ? (
//                           <select
//                             value={formData.time}
//                             onChange={(e) =>
//                               handleFieldEdit("time", e.target.value)
//                             }
//                             className={styles.editInput}
//                             onBlur={() => setEditingField(null)}
//                             autoFocus
//                           >
//                             <option value="">Select a time</option>
//                             {timeSlots.map((time) => (
//                               <option key={time} value={time}>
//                                 {time}
//                               </option>
//                             ))}
//                           </select>
//                         ) : (
//                           <div className={styles.displayValueContainer}>
//                             <span className={styles.detailValue}>
//                               {formData.time}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                   <div>
//                     <button
//                       onClick={() => startEdit("time")}
//                       className={styles.editButton}
//                     >
//                       <Pencil size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 <div
//                   className={styles.detailRow}
//                   style={{ background: "#2F88511A", marginTop: "2rem" }}
//                 >
//                   <div className={styles.iconLabelValue}>
//                     <CheckCircle2
//                       size={24}
//                       style={{ margin: "8px", color: "#2F8851" }}
//                     />
//                     <div
//                       className={styles.labelValue}
//                       style={{ display: "flex", flexDirection: "column" }}
//                     >
//                       <span
//                         className={styles.detailLabel}
//                         style={{ fontSize: "12px", color: "#2F8851" }}
//                       >
//                         Almost there!
//                       </span>
//                       <div style={{ fontSize: "10px" }}>
//                         You'll receive a confirmation email with calendar invite
//                         and meeting details.
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className={styles.stepActions}>
//                 <button onClick={prevStep} className={styles.primaryButton}>
//                   <ArrowLeft />
//                   Back
//                 </button>
//                 <button 
//                   onClick={handleSubmit} 
//                   className={styles.primaryButton}
//                   disabled={isSubmitting || Object.values(formErrors).some(error => error !== "")}
//                 >
//                   {isSubmitting ? "Booking..." : "Confirm Booking"}
//                   {!isSubmitting && <CheckCircle2 />}
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Step 5: Success */}
//           {currentStep === 5 && (
//             <div className={styles.successContent}>
//               {/* Animated Check Circle */}
//               <div className={styles.animatedCheckContainer}>
//                 <svg className={styles.animatedCheckmark} viewBox="0 0 52 52">
//                   <circle
//                     className={styles.animatedCheckCircle}
//                     cx="26"
//                     cy="26"
//                     r="25"
//                     fill="none"
//                   />
//                   <path
//                     className={styles.animatedCheckCheck}
//                     fill="none"
//                     d="M14.1 27.2l7.1 7.2 16.7-16.8"
//                   />
//                 </svg>
//               </div>

//               <h3>You're All Set!</h3>
//               <p>
//                 Your appointment has been confirmed. We've sent the details to
//                 your email.
//               </p>

//               <div className={styles.successActions}>
//                 <div className={styles.detailRow} style={{ padding: "12px" }}>
//                   <div className={styles.iconLabelValue}>
//                     <Calendar size={24} style={{ margin: "8px" }} />
//                     <div
//                       className={styles.labelValue}
//                       style={{ display: "flex", flexDirection: "column" }}
//                     >
//                       <span
//                         className={styles.detailLabel}
//                         style={{ fontSize: "12px", textAlign: "left" }}
//                       >
//                         When
//                       </span>
//                       <div style={{ fontSize: "8px" }}>
//                         {formData.date && formData.time && (
//                           <span
//                             className={styles.appointmentSummary}
//                             style={{
//                               color: "#111111B2",
//                               textAlign: "left",
//                               margin: "0px",
//                             }}
//                           >
//                             <p style={{ margin: "0px" }}>
//                               {formatDate(formData.date)} at {formData.time}
//                             </p>
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => {
//                     if (navigator.share) {
//                       navigator.share({
//                         title: "Appointment Confirmation",
//                         text: `Your appointment with i11Labs is scheduled for ${formData.date} at ${formData.time}`,
//                       });
//                     } else {
//                       navigator.clipboard.writeText(
//                         `Appointment with i11Labs - ${formData.date} at ${formData.time}`
//                       );
//                       alert("Appointment details copied to clipboard!");
//                     }
//                   }}
//                   className={styles.secondaryButton}
//                 >
//                   <Share2 size={20} style={{ marginRight: "1rem" }} />
//                   Share Appointment
//                 </button>

//                 <button onClick={resetForm} className={styles.primaryButton}>
//                   Done
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookingSidebar;

"use client";
import { useState, useRef, useEffect } from "react";
import {
  X,
  Clock,
  CheckCircle2,
  Pencil,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MonitorPlay,
  Handshake,
  Headset,
  Lightbulb,
  UserRound,
  Mail,
  BriefcaseBusiness,
  Phone,
  Calendar,
  ArrowLeft,
  Share2,
} from "lucide-react";
import styles from "./sidebar.module.css";

const BookingSidebar = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });
  const [formErrors, setFormErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const sidebarRef = useRef(null);

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  };

  const validateName = (name) => {
    return name.trim().length >= 2;
  };

  const validateRequired = (value) => {
    return value.trim() !== "";
  };

  // Validate individual field
  const validateField = (field, value) => {
    let error = "";

    switch (field) {
      case "firstName":
      case "lastName":
        if (!value.trim()) {
          error = "This field is required";
        } else if (!validateName(value)) {
          error = "Must be at least 2 characters long";
        }
        break;
      case "email":
        if (!value.trim()) {
          error = "Email is required";
        } else if (!validateEmail(value)) {
          error = "Please enter a valid email address";
        }
        break;
      case "phone":
        if (!value.trim()) {
          error = "Phone number is required";
        } else if (!validatePhone(value)) {
          error = "Please enter a valid phone number";
        }
        break;
      case "service":
        if (!value.trim()) {
          error = "Service selection is required";
        }
        break;
      case "date":
        if (!value.trim()) {
          error = "Date selection is required";
        }
        break;
      case "time":
        if (!value.trim()) {
          error = "Time selection is required";
        }
        break;
      default:
        break;
    }

    return error;
  };

  // Validate all personal information fields
  const validatePersonalInfo = () => {
    const errors = {
      firstName: validateField("firstName", formData.firstName),
      lastName: validateField("lastName", formData.lastName),
      email: validateField("email", formData.email),
      phone: validateField("phone", formData.phone),
    };

    setFormErrors(prev => ({ ...prev, ...errors }));

    // Check if all fields are valid (no errors)
    return !Object.values(errors).some(error => error !== "");
  };

  // Validate all fields for review step
  const validateAllFields = () => {
    const errors = {
      firstName: validateField("firstName", formData.firstName),
      lastName: validateField("lastName", formData.lastName),
      email: validateField("email", formData.email),
      phone: validateField("phone", formData.phone),
      service: validateField("service", formData.service),
      date: validateField("date", formData.date),
      time: validateField("time", formData.time),
    };

    setFormErrors(errors);

    // Check if all fields are valid (no errors)
    return !Object.values(errors).some(error => error !== "");
  };

  // Handle input change with validation
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  // Handle blur event for validation
  const handleInputBlur = (field, value) => {
    const error = validateField(field, value);
    setFormErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        if (editingField) {
          setEditingField(null);
        } else {
          onClose();
        }
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscapeKey);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscapeKey);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, editingField]);

  const services = [
    "i11fleet Demo",
    "AI Powered Load Board",
    "Technical Support",
    "Custom Project",
  ];

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  // Calendar functions
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const generateCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const calendar = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      calendar.push(null);
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      calendar.push(
        new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i)
      );
    }
    return calendar;
  };

  const handleDateSelect = (date) => {
    if (date) {
      // Create a new date in local timezone (prevent UTC shift)
      const localDate = new Date(
        date.getTime() - date.getTimezoneOffset() * 60000
      );
      const dateString = localDate.toISOString().split("T")[0];
      setFormData((prev) => ({ ...prev, date: dateString }));
      // Clear date error when date is selected
      if (formErrors.date) {
        setFormErrors((prev) => ({
          ...prev,
          date: "",
        }));
      }
    }
  };

  const navigateMonth = (direction) => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev);
      if (direction === "prev") {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date) => {
    if (!date || !formData.date) return false;
    const localDate = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000
    );
    return formData.date === localDate.toISOString().split("T")[0];
  };

  const isPastDate = (date) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const nextStep = () => {
    if (currentStep === 1) {
      // Validate personal information before proceeding
      if (!validatePersonalInfo()) {
        return;
      }
    }
    
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
  try {
    setIsSubmitting(true);
    
    // Final validation before submission
    if (!validateAllFields()) {
      setIsSubmitting(false);
      return;
    }

    // Prepare the data for API
    const bookingData = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      service: formData.service,
      date: formData.date,
      time: formData.time,
    };

    // Send data to API
    const response = await fetch(
      "https://www.i11labs.com/i11nodeemail/api/emailService/i11appointment",
      // "http://localhost:5002/api/emailService/i11appointment", 
      {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingData),
    });

    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.message || `HTTP error! status: ${response.status}`);
    }

    console.log("Booking successful:", result);
    
    // Proceed to success step
    nextStep();
  } catch (error) {
    console.error("Booking failed:", error);
    alert(error.message || "There was an error booking your appointment. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};

  const resetForm = () => {
    setCurrentStep(1);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: "",
      date: "",
      time: "",
    });
    setFormErrors({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: "",
      date: "",
      time: "",
    });
    setEditingField(null);
    setCurrentMonth(new Date());
    setIsSubmitting(false);
    onClose();
  };

  // Edit functionality for review step
  const startEdit = (field) => {
    setEditingField(field);
  };

  const handleFieldEdit = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    
    // Validate the field when editing in review step
    const error = validateField(field, value);
    setFormErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
    
    setEditingField(null);
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (!isOpen) return null;

  return (
    <div className={styles.sidebarOverlay}>
      <div className={styles.bookingSidebar} ref={sidebarRef}>
        {/* Header */}
        <div className={styles.sidebarHeader}>
          <div className={styles.sidebarHeader1}>
            <h3>Book Appointment</h3>
            <p>It just takes 60 seconds</p>
          </div>
          <button
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Close booking sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Progress Steps */}
        <div className={styles.progressSteps}>
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className={styles.stepContainer}>
              <div
                className={`${styles.stepCircle} ${
                  currentStep >= step ? styles.active : ""
                }`}
              >
                {step}
              </div>
              {step < 5 && (
                <div
                  className={`${styles.stepLine} ${
                    currentStep > step ? styles.active : ""
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className={styles.sidebarContent}>
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className={styles.stepContent}>
              <div className={styles.stepHeader}>
                <h4>Let's start with your details</h4>
                <p>We'll use this information to confirm your appointment</p>
              </div>

              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label>First Name *</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    onBlur={(e) => handleInputBlur("firstName", e.target.value)}
                    placeholder="Enter your first name"
                    className={formErrors.firstName ? styles.inputError : ""}
                  />
                  {formErrors.firstName && (
                    <span className={styles.errorText}>{formErrors.firstName}</span>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label>Last Name *</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      handleInputChange("lastName", e.target.value)
                    }
                    onBlur={(e) => handleInputBlur("lastName", e.target.value)}
                    placeholder="Enter your last name"
                    className={formErrors.lastName ? styles.inputError : ""}
                  />
                  {formErrors.lastName && (
                    <span className={styles.errorText}>{formErrors.lastName}</span>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label>Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    onBlur={(e) => handleInputBlur("email", e.target.value)}
                    placeholder="Enter your email"
                    className={formErrors.email ? styles.inputError : ""}
                  />
                  {formErrors.email && (
                    <span className={styles.errorText}>{formErrors.email}</span>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    onBlur={(e) => handleInputBlur("phone", e.target.value)}
                    placeholder="Enter your phone number"
                    className={formErrors.phone ? styles.inputError : ""}
                  />
                  {formErrors.phone && (
                    <span className={styles.errorText}>{formErrors.phone}</span>
                  )}
                </div>
              </div>

              <div className={styles.stepActions}>
                <button
                  onClick={nextStep}
                  disabled={
                    !formData.firstName ||
                    !formData.lastName ||
                    !formData.email ||
                    !formData.phone ||
                    Object.values(formErrors).some(error => error !== "")
                  }
                  className={styles.primaryButton}
                >
                  Continue
                  <ArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Service Selection */}
          {currentStep === 2 && (
            <div className={styles.stepContent}>
              <div className={styles.stepHeader}>
                <h4>What brings you here?</h4>
                <p>Select the service you're interested in</p>
              </div>

              <div className={styles.serviceOptions}>
                {/* i11fleet Demo */}
                <div
                  className={`${styles.serviceOption} ${
                    formData.service === "i11fleet Demo" ? styles.selected : ""
                  }`}
                  onClick={() => {
                    handleInputChange("service", "i11fleet Demo");
                    // Clear service error when service is selected
                    if (formErrors.service) {
                      setFormErrors((prev) => ({
                        ...prev,
                        service: "",
                      }));
                    }
                  }}
                >
                  <div className={styles.serviceContent}>
                    <div className={styles.serviceIcon}>
                      <MonitorPlay size={24} />
                    </div>
                    <div className={styles.serviceText}>
                      <div className={styles.serviceName}>i11fleet Demo</div>
                      <div className={styles.serviceDescription}>
                        See our products in action
                      </div>
                    </div>
                  </div>
                  {formData.service === "i11fleet Demo" && (
                    <CheckCircle2 size={20} />
                  )}
                </div>

                {/* AI Powered Load Board */}
                <div
                  className={`${styles.serviceOption} ${
                    formData.service === "AI Powered Load Board"
                      ? styles.selected
                      : ""
                  }`}
                  onClick={() => {
                    handleInputChange("service", "AI Powered Load Board");
                    // Clear service error when service is selected
                    if (formErrors.service) {
                      setFormErrors((prev) => ({
                        ...prev,
                        service: "",
                      }));
                    }
                  }}
                >
                  <div className={styles.serviceContent}>
                    <div className={styles.serviceIcon}>
                      <Handshake size={24} />
                    </div>
                    <div className={styles.serviceText}>
                      <div className={styles.serviceName}>
                        AI Powered Load Board
                      </div>
                      <div className={styles.serviceDescription}>
                        Explore collaboration opportunities
                      </div>
                    </div>
                  </div>
                  {formData.service === "AI Powered Load Board" && (
                    <CheckCircle2 size={20} />
                  )}
                </div>

                {/* Technical Support */}
                <div
                  className={`${styles.serviceOption} ${
                    formData.service === "Technical Support"
                      ? styles.selected
                      : ""
                  }`}
                  onClick={() => {
                    handleInputChange("service", "Technical Support");
                    // Clear service error when service is selected
                    if (formErrors.service) {
                      setFormErrors((prev) => ({
                        ...prev,
                        service: "",
                      }));
                    }
                  }}
                >
                  <div className={styles.serviceContent}>
                    <div className={styles.serviceIcon}>
                      <Headset size={24} />
                    </div>
                    <div className={styles.serviceText}>
                      <div className={styles.serviceName}>
                        Technical Support
                      </div>
                      <div className={styles.serviceDescription}>
                        Get help with technical issues
                      </div>
                    </div>
                  </div>
                  {formData.service === "Technical Support" && (
                    <CheckCircle2 size={20} />
                  )}
                </div>

                {/* Custom Project */}
                <div
                  className={`${styles.serviceOption} ${
                    formData.service === "Custom Project" ? styles.selected : ""
                  }`}
                  onClick={() => {
                    handleInputChange("service", "Custom Project");
                    // Clear service error when service is selected
                    if (formErrors.service) {
                      setFormErrors((prev) => ({
                        ...prev,
                        service: "",
                      }));
                    }
                  }}
                >
                  <div className={styles.serviceContent}>
                    <div className={styles.serviceIcon}>
                      <Lightbulb size={24} />
                    </div>
                    <div className={styles.serviceText}>
                      <div className={styles.serviceName}>Custom Project</div>
                      <div className={styles.serviceDescription}>
                        Discuss your unique requirements
                      </div>
                    </div>
                  </div>
                  {formData.service === "Custom Project" && (
                    <CheckCircle2 size={20} />
                  )}
                </div>
              </div>

              {formErrors.service && (
                <div style={{ marginTop: '1rem' }}>
                  <span className={styles.errorText}>{formErrors.service}</span>
                </div>
              )}

              <div className={styles.stepActions}>
                <button onClick={prevStep} className={styles.primaryButton}>
                  <ArrowLeft />
                  Back
                </button>
                <button
                  onClick={nextStep}
                  disabled={!formData.service}
                  className={styles.primaryButton}
                >
                  Next
                  <ArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Date & Time Selection */}
          {currentStep === 3 && (
            <div className={styles.stepContent}>
              <div className={styles.stepHeader}>
                <h4>Pick your perfect time</h4>
                <p>Choose a date and time that works for you</p>
              </div>

              <div className={styles.dateTimeSelection}>
                {/* Calendar Section */}
                <label>Select Date *</label>
                {formErrors.date && (
                  <span className={styles.errorText} style={{ display: 'block', marginBottom: '0.5rem' }}>
                    {formErrors.date}
                  </span>
                )}
                <div className={styles.calendarSection}>
                  <div className={styles.calendarHeader}>
                    <button
                      onClick={() => navigateMonth("prev")}
                      className={styles.calendarNavButton}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <h5>
                      {monthNames[currentMonth.getMonth()]}{" "}
                      {currentMonth.getFullYear()}
                    </h5>
                    <button
                      onClick={() => navigateMonth("next")}
                      className={styles.calendarNavButton}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>

                  <div className={styles.calendarGrid}>
                    {/* Day headers */}
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                      (day) => (
                        <div key={day} className={styles.calendarDayHeader}>
                          {day}
                        </div>
                      )
                    )}

                    {/* Calendar days */}
                    {generateCalendar().map((date, index) => (
                      <button
                        key={index}
                        className={`${styles.calendarDay} ${
                          isSelected(date) ? styles.selectedDate : ""
                        } ${isToday(date) ? styles.today : ""} ${
                          isPastDate(date) ? styles.pastDate : ""
                        }`}
                        onClick={() =>
                          !isPastDate(date) && handleDateSelect(date)
                        }
                        disabled={isPastDate(date)}
                      >
                        {date ? date.getDate() : ""}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Selection */}
                <div className={styles.formGroup}>
                  <label>Select Time *</label>
                  {formErrors.time && (
                    <span className={styles.errorText} style={{ display: 'block', marginBottom: '0.5rem' }}>
                      {formErrors.time}
                    </span>
                  )}
                  <div className={styles.timeSlots}>
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        className={`${styles.timeSlot} ${
                          formData.time === time ? styles.selectedTime : ""
                        }`}
                        onClick={() => {
                          handleInputChange("time", time);
                          // Clear time error when time is selected
                          if (formErrors.time) {
                            setFormErrors((prev) => ({
                              ...prev,
                              time: "",
                            }));
                          }
                        }}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
                {formData.date && formData.time && (
                  <span className={styles.appointmentSummary}>
                    Appointment scheduled for{" "}
                    <strong>{formatDate(formData.date)}</strong> at{" "}
                    <strong>{formData.time}</strong>
                  </span>
                )}
              </div>

              <div className={styles.stepActions}>
                <button onClick={prevStep} className={styles.primaryButton}>
                  <ArrowLeft />
                  Back
                </button>
                <button
                  onClick={nextStep}
                  disabled={!formData.date || !formData.time}
                  className={styles.primaryButton}
                >
                  Next
                  <ArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Review & Confirm */}
          {currentStep === 4 && (
            <div className={styles.stepContent}>
              <div className={styles.stepHeader}>
                <h4>Review Appointment</h4>
                <p>Double-check everything looks good before confirming</p>
              </div>

              <div className={styles.reviewDetails}>
                {/* First Name */}
                <div className={styles.detailRow}>
                  <div className={styles.iconLabelValue}>
                    <UserRound size={20} style={{ margin: "8px" }} />
                    <div
                      className={styles.labelValue}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <span className={styles.detailLabel}>First Name</span>
                      <div className={styles.detailValueContainer}>
                        {editingField === "firstName" ? (
                          <div>
                            <input
                              type="text"
                              value={formData.firstName}
                              onChange={(e) =>
                                handleFieldEdit("firstName", e.target.value)
                              }
                              className={`${styles.editInput} ${
                                formErrors.firstName ? styles.inputError : ""
                              }`}
                              onBlur={() => setEditingField(null)}
                              autoFocus
                            />
                            {formErrors.firstName && (
                              <span className={styles.errorText}>{formErrors.firstName}</span>
                            )}
                          </div>
                        ) : (
                          <div className={styles.displayValueContainer}>
                            <span className={styles.detailValue}>
                              {formData.firstName}
                            </span>
                            {formErrors.firstName && (
                              <span className={styles.errorText}>{formErrors.firstName}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => startEdit("firstName")}
                      className={styles.editButton}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </div>

                {/* Last Name */}
                <div className={styles.detailRow}>
                  <div className={styles.iconLabelValue}>
                    <UserRound size={20} style={{ margin: "8px" }} />
                    <div
                      className={styles.labelValue}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <span className={styles.detailLabel}>Last Name</span>
                      <div className={styles.detailValueContainer}>
                        {editingField === "lastName" ? (
                          <div>
                            <input
                              type="text"
                              value={formData.lastName}
                              onChange={(e) =>
                                handleFieldEdit("lastName", e.target.value)
                              }
                              className={`${styles.editInput} ${
                                formErrors.lastName ? styles.inputError : ""
                              }`}
                              onBlur={() => setEditingField(null)}
                              autoFocus
                            />
                            {formErrors.lastName && (
                              <span className={styles.errorText}>{formErrors.lastName}</span>
                            )}
                          </div>
                        ) : (
                          <div className={styles.displayValueContainer}>
                            <span className={styles.detailValue}>
                              {formData.lastName}
                            </span>
                            {formErrors.lastName && (
                              <span className={styles.errorText}>{formErrors.lastName}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => startEdit("lastName")}
                      className={styles.editButton}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </div>

                {/* Email */}
                <div className={styles.detailRow}>
                  <div className={styles.iconLabelValue}>
                    <Mail size={20} style={{ margin: "8px" }} />
                    <div
                      className={styles.labelValue}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <span className={styles.detailLabel}>Email</span>
                      <div className={styles.detailValueContainer}>
                        {editingField === "email" ? (
                          <div>
                            <input
                              type="email"
                              value={formData.email}
                              onChange={(e) =>
                                handleFieldEdit("email", e.target.value)
                              }
                              className={`${styles.editInput} ${
                                formErrors.email ? styles.inputError : ""
                              }`}
                              onBlur={() => setEditingField(null)}
                              autoFocus
                            />
                            {formErrors.email && (
                              <span className={styles.errorText}>{formErrors.email}</span>
                            )}
                          </div>
                        ) : (
                          <div className={styles.displayValueContainer}>
                            <span className={styles.detailValue}>
                              {formData.email}
                            </span>
                            {formErrors.email && (
                              <span className={styles.errorText}>{formErrors.email}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => startEdit("email")}
                      className={styles.editButton}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </div>

                {/* Phone number */}
                <div className={styles.detailRow}>
                  <div className={styles.iconLabelValue}>
                    <Phone size={20} style={{ margin: "8px" }} />
                    <div
                      className={styles.labelValue}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <span className={styles.detailLabel}>Phone No</span>
                      <div className={styles.detailValueContainer}>
                        {editingField === "phone" ? (
                          <div>
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) =>
                                handleFieldEdit("phone", e.target.value)
                              }
                              className={`${styles.editInput} ${
                                formErrors.phone ? styles.inputError : ""
                              }`}
                              onBlur={() => setEditingField(null)}
                              autoFocus
                            />
                            {formErrors.phone && (
                              <span className={styles.errorText}>{formErrors.phone}</span>
                            )}
                          </div>
                        ) : (
                          <div className={styles.displayValueContainer}>
                            <span className={styles.detailValue}>
                              {formData.phone}
                            </span>
                            {formErrors.phone && (
                              <span className={styles.errorText}>{formErrors.phone}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => startEdit("phone")}
                      className={styles.editButton}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </div>

                {/* Service */}
                <div className={styles.detailRow}>
                  <div className={styles.iconLabelValue}>
                    <BriefcaseBusiness size={20} style={{ margin: "8px" }} />
                    <div
                      className={styles.labelValue}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <span className={styles.detailLabel}>Service</span>
                      <div className={styles.detailValueContainer}>
                        {editingField === "service" ? (
                          <div>
                            <select
                              value={formData.service}
                              onChange={(e) =>
                                handleFieldEdit("service", e.target.value)
                              }
                              className={`${styles.serviceSelect} ${
                                formErrors.service ? styles.inputError : ""
                              }`}
                              onBlur={() => setEditingField(null)}
                              autoFocus
                            >
                              <option value="">Select a service</option>
                              {services.map((service) => (
                                <option key={service} value={service}>
                                  {service}
                                </option>
                              ))}
                            </select>
                            {formErrors.service && (
                              <span className={styles.errorText}>{formErrors.service}</span>
                            )}
                          </div>
                        ) : (
                          <div className={styles.displayValueContainer}>
                            <span className={styles.detailValue}>
                              {formData.service}
                            </span>
                            {formErrors.service && (
                              <span className={styles.errorText}>{formErrors.service}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => startEdit("service")}
                      className={styles.editButton}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </div>

                {/* Date */}
                <div className={styles.detailRow}>
                  <div className={styles.iconLabelValue}>
                    <Calendar size={20} style={{ margin: "8px" }} />
                    <div
                      className={styles.labelValue}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <span className={styles.detailLabel}>Date</span>
                      <div className={styles.detailValueContainer}>
                        {editingField === "date" ? (
                          <div>
                            <input
                              type="date"
                              value={formData.date}
                              onChange={(e) =>
                                handleFieldEdit("date", e.target.value)
                              }
                              className={`${styles.editInput} ${
                                formErrors.date ? styles.inputError : ""
                              }`}
                              onBlur={() => setEditingField(null)}
                              autoFocus
                            />
                            {formErrors.date && (
                              <span className={styles.errorText}>{formErrors.date}</span>
                            )}
                          </div>
                        ) : (
                          <div className={styles.displayValueContainer}>
                            <span className={styles.detailValue}>
                              {formatDate(formData.date)}
                            </span>
                            {formErrors.date && (
                              <span className={styles.errorText}>{formErrors.date}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => startEdit("date")}
                      className={styles.editButton}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </div>

                {/* Time */}
                <div className={styles.detailRow}>
                  <div className={styles.iconLabelValue}>
                    <Clock size={20} style={{ margin: "8px" }} />
                    <div
                      className={styles.labelValue}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <span className={styles.detailLabel}>Time</span>
                      <div className={styles.detailValueContainer}>
                        {editingField === "time" ? (
                          <div>
                            <select
                              value={formData.time}
                              onChange={(e) =>
                                handleFieldEdit("time", e.target.value)
                              }
                              className={`${styles.editInput} ${
                                formErrors.time ? styles.inputError : ""
                              }`}
                              onBlur={() => setEditingField(null)}
                              autoFocus
                            >
                              <option value="">Select a time</option>
                              {timeSlots.map((time) => (
                                <option key={time} value={time}>
                                  {time}
                                </option>
                              ))}
                            </select>
                            {formErrors.time && (
                              <span className={styles.errorText}>{formErrors.time}</span>
                            )}
                          </div>
                        ) : (
                          <div className={styles.displayValueContainer}>
                            <span className={styles.detailValue}>
                              {formData.time}
                            </span>
                            {formErrors.time && (
                              <span className={styles.errorText}>{formErrors.time}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    <button
                      onClick={() => startEdit("time")}
                      className={styles.editButton}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </div>

                <div
                  className={styles.detailRow}
                  style={{ background: "#2F88511A", marginTop: "2rem" }}
                >
                  <div className={styles.iconLabelValue}>
                    <CheckCircle2
                      size={24}
                      style={{ margin: "8px", color: "#2F8851" }}
                    />
                    <div
                      className={styles.labelValue}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <span
                        className={styles.detailLabel}
                        style={{ fontSize: "12px", color: "#2F8851" }}
                      >
                        Almost there!
                      </span>
                      <div style={{ fontSize: "10px" }}>
                        You'll receive a confirmation email with calendar invite
                        and meeting details.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.stepActions}>
                <button onClick={prevStep} className={styles.primaryButton}>
                  <ArrowLeft />
                  Back
                </button>
                <button 
                  onClick={handleSubmit} 
                  className={styles.primaryButton}
                  disabled={isSubmitting || Object.values(formErrors).some(error => error !== "")}
                >
                  {isSubmitting ? "Booking..." : "Confirm Booking"}
                  {!isSubmitting && <CheckCircle2 />}
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Success */}
          {currentStep === 5 && (
            <div className={styles.successContent}>
              {/* Animated Check Circle */}
              <div className={styles.animatedCheckContainer}>
                <svg className={styles.animatedCheckmark} viewBox="0 0 52 52">
                  <circle
                    className={styles.animatedCheckCircle}
                    cx="26"
                    cy="26"
                    r="25"
                    fill="none"
                  />
                  <path
                    className={styles.animatedCheckCheck}
                    fill="none"
                    d="M14.1 27.2l7.1 7.2 16.7-16.8"
                  />
                </svg>
              </div>

              <h3>You're All Set!</h3>
              <p>
                Your appointment has been confirmed. We've sent the details to
                your email.
              </p>

              <div className={styles.successActions}>
                <div className={styles.detailRow} style={{ padding: "12px" }}>
                  <div className={styles.iconLabelValue}>
                    <Calendar size={24} style={{ margin: "8px" }} />
                    <div
                      className={styles.labelValue}
                      style={{ display: "flex", flexDirection: "column" }}
                    >
                      <span
                        className={styles.detailLabel}
                        style={{ fontSize: "12px", textAlign: "left" }}
                      >
                        When
                      </span>
                      <div style={{ fontSize: "8px" }}>
                        {formData.date && formData.time && (
                          <span
                            className={styles.appointmentSummary}
                            style={{
                              color: "#111111B2",
                              textAlign: "left",
                              margin: "0px",
                            }}
                          >
                            <p style={{ margin: "0px" }}>
                              {formatDate(formData.date)} at {formData.time}
                            </p>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: "Appointment Confirmation",
                        text: `Your appointment with i11Labs is scheduled for ${formData.date} at ${formData.time}`,
                      });
                    } else {
                      navigator.clipboard.writeText(
                        `Appointment with i11Labs - ${formData.date} at ${formData.time}`
                      );
                      alert("Appointment details copied to clipboard!");
                    }
                  }}
                  className={styles.secondaryButton}
                >
                  <Share2 size={20} style={{ marginRight: "1rem" }} />
                  Share Appointment
                </button>

                <button onClick={resetForm} className={styles.primaryButton}>
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingSidebar;