import { useState, useMemo, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface DateTimePickerProps {
  selectedDate: string | null;
  selectedTime: string | null;
  onDateSelect: (date: string) => void;
  onTimeSelect: (time: string) => void;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const TIME_SLOTS = [
  { label: "7:00 AM", value: "07:00" },
  { label: "8:00 AM", value: "08:00" },
  { label: "9:00 AM", value: "09:00" },
  { label: "10:00 AM", value: "10:00" },
  { label: "11:00 AM", value: "11:00" },
  { label: "12:00 PM", value: "12:00" },
  { label: "1:00 PM", value: "13:00" },
  { label: "2:00 PM", value: "14:00" },
  { label: "3:00 PM", value: "15:00" },
  { label: "4:00 PM", value: "16:00" },
  { label: "5:00 PM", value: "17:00" },
  { label: "6:00 PM", value: "18:00" },
];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

export default function DateTimePicker({
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
}: DateTimePickerProps) {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [bookedSlots, setBookedSlots] = useState<Set<string>>(new Set());

  // Fetch all booked date+time slots
  useEffect(() => {
    const fetchBookedSlots = async () => {
      const { data, error } = await supabase
        .from("bookings")
        .select("booking_date, booking_time")
        .eq("status", "confirmed");

      if (error) {
        console.error("Failed to fetch booked slots:", error);
        return;
      }

      const slots = new Set<string>();
      (data || []).forEach((booking: { booking_date: string; booking_time: string }) => {
        slots.add(`${booking.booking_date}|${booking.booking_time}`);
      });
      setBookedSlots(slots);
    };

    fetchBookedSlots();
  }, []);

  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(viewYear, viewMonth);
    const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
    const days: (number | null)[] = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      days.push(d);
    }
    return days;
  }, [viewMonth, viewYear]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const isPastDate = (day: number): boolean => {
    const date = new Date(viewYear, viewMonth, day);
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return date < todayStart;
  };

  const isSunday = (day: number): boolean => {
    return new Date(viewYear, viewMonth, day).getDay() === 0;
  };

  const isFullyBooked = (day: number): boolean => {
    const monthStr = String(viewMonth + 1).padStart(2, "0");
    const dayStr = String(day).padStart(2, "0");
    const dateStr = `${viewYear}-${monthStr}-${dayStr}`;

    // Day is fully booked if every time slot is taken
    return TIME_SLOTS.every((slot) => bookedSlots.has(`${dateStr}|${slot.value}`));
  };

  const isDisabled = (day: number): boolean => {
    return isPastDate(day) || isSunday(day);
  };

  const isToday = (day: number): boolean => {
    return (
      day === today.getDate() &&
      viewMonth === today.getMonth() &&
      viewYear === today.getFullYear()
    );
  };

  const handleDayClick = (day: number) => {
    if (isDisabled(day)) return;
    const monthStr = String(viewMonth + 1).padStart(2, "0");
    const dayStr = String(day).padStart(2, "0");
    const dateStr = `${viewYear}-${monthStr}-${dayStr}`;
    onDateSelect(dateStr);
    onTimeSelect("");
  };

  const formatDateDisplay = (dateStr: string) => {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-");
    const date = new Date(Number(y), Number(m) - 1, Number(d));
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <div className="label-cinzel mb-3">Step 2</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-3 font-display">
          Choose{" "}
          <span className="text-gold-gradient">Date & Time</span>
        </h2>
        <div className="ornament-divider max-w-[180px] mx-auto mb-4">
          <span>◆</span>
        </div>
        <p className="max-w-lg mx-auto text-sm text-foreground-400 leading-relaxed">
          Pick a day and time that works for you. We'll be there, rain or shine — except Sundays.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Calendar */}
        <div className="p-4 md:p-6 bg-background-100/30 border border-background-300/30">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-5">
            <button
              onClick={prevMonth}
              className="w-8 h-8 flex items-center justify-center text-foreground-400 hover:text-primary-500 transition-colors duration-200 cursor-pointer"
              aria-label="Previous month"
            >
              <i className="ri-arrow-left-s-line" />
            </button>
            <h3 className="text-base font-semibold text-foreground-100 font-display tracking-wide">
              {MONTHS[viewMonth]} {viewYear}
            </h3>
            <button
              onClick={nextMonth}
              className="w-8 h-8 flex items-center justify-center text-foreground-400 hover:text-primary-500 transition-colors duration-200 cursor-pointer"
              aria-label="Next month"
            >
              <i className="ri-arrow-right-s-line" />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {DAYS_OF_WEEK.map((d) => (
              <div
                key={d}
                className="text-center text-[10px] md:text-xs font-semibold text-foreground-600 tracking-wider uppercase font-cinzel py-1"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Day Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="aspect-square" />;
              }

              const disabled = isDisabled(day);
              const fullyBooked = !isDisabled(day) && isFullyBooked(day);
              const selected = selectedDate
                ? day === Number(selectedDate.split("-")[2]) &&
                  viewMonth === Number(selectedDate.split("-")[1]) - 1 &&
                  viewYear === Number(selectedDate.split("-")[0])
                : false;
              const todayClass = isToday(day);

              return (
                <button
                  key={`day-${day}`}
                  onClick={() => handleDayClick(day)}
                  disabled={disabled}
                  className={`aspect-square flex items-center justify-center text-xs md:text-sm transition-all duration-200 ${
                    disabled
                      ? "text-foreground-700/30 cursor-not-allowed"
                      : fullyBooked
                      ? "text-foreground-600 cursor-pointer hover:bg-background-200/50 line-through decoration-foreground-600/40"
                      : selected
                      ? "bg-primary-500 text-background-50 font-semibold cursor-pointer"
                      : todayClass
                      ? "border border-primary-500 text-primary-500 font-semibold cursor-pointer hover:bg-primary-500/10"
                      : "text-foreground-300 cursor-pointer hover:bg-background-200/50"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-4 pt-4 border-t border-background-300/30 flex flex-wrap items-center gap-4 text-xs text-foreground-600">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-primary-500 inline-block" />
              Selected
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 border border-background-300/30 inline-block" />
              Available
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-foreground-600 line-through">30</span>
              Fully Booked
            </div>
          </div>

          {/* Selected Date Display */}
          {selectedDate && (
            <div className="mt-4 pt-4 border-t border-background-300/30 flex items-center gap-2">
              <i className="ri-calendar-check-line text-primary-500" />
              <span className="text-sm text-foreground-300">
                {formatDateDisplay(selectedDate)}
              </span>
            </div>
          )}
        </div>

        {/* Time Slots */}
        <div className="p-4 md:p-6 bg-background-100/30 border border-background-300/30">
          <h3 className="text-sm font-semibold text-foreground-200 font-display mb-5 tracking-wide">
            Available Time Slots
          </h3>

          {!selectedDate ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 flex items-center justify-center text-foreground-600 mb-3">
                <i className="ri-time-line text-2xl" />
              </div>
              <p className="text-sm text-foreground-500">
                Select a date first to see available time slots.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => {
                const isSelected = selectedTime === slot.value;
                const isBooked = bookedSlots.has(`${selectedDate}|${slot.value}`);
                return (
                  <button
                    key={slot.value}
                    onClick={() => !isBooked && onTimeSelect(slot.value)}
                    disabled={isBooked}
                    className={`px-3 py-2.5 text-xs md:text-sm border transition-all duration-200 ${
                      isBooked
                        ? "border-background-300/20 text-foreground-700/40 cursor-not-allowed bg-background-200/30 line-through decoration-foreground-600/30"
                        : isSelected
                        ? "border-primary-500 bg-primary-500 text-background-50 font-semibold cursor-pointer"
                        : "border-background-300/50 text-foreground-400 hover:border-primary-500/50 hover:text-primary-500 cursor-pointer"
                    }`}
                  >
                    {isBooked ? (
                      <span className="flex items-center justify-center gap-1">
                        {slot.label}
                        <i className="ri-lock-line text-[10px]" />
                      </span>
                    ) : (
                      slot.label
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {selectedDate && selectedTime && (
            <div className="mt-4 pt-4 border-t border-background-300/30 flex items-center gap-2">
              <i className="ri-check-line text-primary-500" />
              <span className="text-sm text-foreground-300">
                {TIME_SLOTS.find((s) => s.value === selectedTime)?.label} on {formatDateDisplay(selectedDate)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}