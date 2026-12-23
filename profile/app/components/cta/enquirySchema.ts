import { isValidPhoneNumber } from "libphonenumber-js/max";
import { z } from "zod";
import { services } from "../content/services";

// used by both the form and the API route
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  company: z.string().trim().max(100),
  email: z.string().trim().pipe(z.email("Please enter a valid email address.")),
  // optional; the form sends it with the country code
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((value) => !value || isValidPhoneNumber(value, "LK"), "Please enter a valid phone number for the selected country."),
  service: z.string().refine((value) => services.items.some((item) => item.title === value), "Please choose a service."),
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters).").max(3000),
});