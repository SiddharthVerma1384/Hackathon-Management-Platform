// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { Eye, EyeOff, Sparkles } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// import {
//   Field,
//   FieldDescription,
//   FieldGroup,
//   FieldLabel,
// } from "@/components/ui/field";

// import { Input } from "@/components/ui/input";

// export default function Login() {
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#080611] px-4 py-10 text-white">

//       {/* Background Effects */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />
//         <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />
//       </div>

//       {/* Login Container */}
//       <div className="relative z-10 w-full max-w-md">

//         {/* Logo / Heading */}
//         <div className="mb-8 text-center">
//           <div className="mb-4 flex justify-center">
//             <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10">
//               <Sparkles className="h-7 w-7 text-purple-300" />
//             </div>
//           </div>

//           <h1 className="text-3xl font-black tracking-widest text-purple-200">
//             HACKHUB
//           </h1>

//           <p className="mt-2 text-sm text-gray-400">
//             Your gateway to innovation and collaboration
//           </p>
//         </div>

//         {/* Login Card */}
//         <Card className="border-white/10 bg-white/[0.06] text-white shadow-2xl shadow-purple-950/30 backdrop-blur-xl">

//           <CardHeader className="space-y-2">
//             <CardTitle className="text-2xl font-bold">
//               Welcome Back
//             </CardTitle>

//             <CardDescription className="text-gray-400">
//               Enter your credentials to access your account.
//             </CardDescription>
//           </CardHeader>

//           <CardContent>
//             <form
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 // Authentication will be connected here.
//               }}
//             >
//               <FieldGroup className="gap-5">

//                 {/* Email */}
//                 <Field>
//                   <FieldLabel htmlFor="email" className="text-gray-200">
//                     Email Address
//                   </FieldLabel>

//                   <Input
//                     id="email"
//                     type="email"
//                     placeholder="you@example.com"
//                     required
//                     className="h-11 border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus-visible:ring-purple-500"
//                   />
//                 </Field>

//                 {/* Password */}
//                 <Field>
//                   <div className="flex items-center justify-between">
//                     <FieldLabel htmlFor="password" className="text-gray-200">
//                       Password
//                     </FieldLabel>

//                     <Link
//                       href="/forgot-password"
//                       className="text-xs text-purple-300 transition hover:text-purple-200 hover:underline"
//                     >
//                       Forgot password?
//                     </Link>
//                   </div>

//                   <div className="relative">
//                     <Input
//                       id="password"
//                       type={showPassword ? "text" : "password"}
//                       placeholder="Enter your password"
//                       required
//                       className="h-11 border-white/10 bg-white/5 pr-11 text-white placeholder:text-gray-500 focus-visible:ring-purple-500"
//                     />

//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-white"
//                       aria-label={showPassword ? "Hide password" : "Show password"}
//                     >
//                       {showPassword ? (
//                         <EyeOff className="h-4 w-4" />
//                       ) : (
//                         <Eye className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>
//                 </Field>

//                 {/* Login Button */}
//                 <Field>
//                   <Button
//                     type="submit"
//                     className="h-11 w-full bg-purple-600 font-semibold text-white transition hover:bg-purple-500"
//                   >
//                     Login
//                   </Button>
//                 </Field>

//                 {/* Divider */}
//                 <div className="relative flex items-center">
//                   <div className="flex-grow border-t border-white/10" />
//                   <span className="mx-3 text-xs text-gray-500">
//                     OR CONTINUE WITH
//                   </span>
//                   <div className="flex-grow border-t border-white/10" />
//                 </div>

//                 {/* Google Login */}
//                 <Button
//                   type="button"
//                   variant="outline"
//                   className="h-11 w-full border-white/15 bg-white/5 text-white transition hover:bg-white/10 hover:text-white"
//                 >
//                   <svg
//                     viewBox="0 0 48 48"
//                     className="mr-2 h-5 w-5"
//                     aria-hidden="true"
//                   >
//                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
//                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.95 46.98 31.73 46.98 24.55z" />
//                     <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19z" />
//                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
//                   </svg>

//                   Continue with Google
//                 </Button>

//                 {/* Signup */}
//                 <FieldDescription className="text-center text-gray-400">
//                   Don't have an account?{" "}
//                   <Link
//                     href="/signup"
//                     className="font-semibold text-purple-300 hover:text-purple-200 hover:underline"
//                   >
//                     Create account
//                   </Link>
//                 </FieldDescription>

//               </FieldGroup>
//             </form>
//           </CardContent>
//         </Card>

//         {/* Footer */}
//         <p className="mt-6 text-center text-xs text-gray-500">
//           © 2026 HACKHUB. All rights reserved.
//         </p>

//       </div>
//     </main>
//   );
// }
