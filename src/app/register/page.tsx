
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/form";
import { CheckCircle, LogIn, Mail, ShieldCheck, User } from "@/components/ui/icons";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Password validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must contain uppercase, lowercase and at least 6 characters."
      );
      return;
    }

    try {
      setLoading(true);

      const { error } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        image: photoURL.trim(),
      });

      if (error) {
        toast.error(error.message || "Registration failed!");
        return;
      }

      toast.success("Account created successfully!");
      router.push("/events");
      router.refresh();
    } catch (error) {
      console.error("Registration Error:", error);
      toast.error(
        error instanceof Error ? error.message : "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
  const passwordLooksValid =
    password.length > 0 && passwordRegex.test(password);

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join Kindora and make a difference in your community."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800 dark:text-brand-300"
          >
            Login
          </Link>
        </>
      }
    >
      <form onSubmit={handleRegister} className="space-y-5">
        <Field label="Full Name" htmlFor="register-name" required>
          <div className="relative">
            <User
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-2"
            />
            <Input
              id="register-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="pl-11"
            />
          </div>
        </Field>

        <Field label="Email Address" htmlFor="register-email" required>
          <div className="relative">
            <Mail
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-2"
            />
            <Input
              id="register-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="pl-11"
            />
          </div>
        </Field>

        <Field
          label="Profile Photo URL"
          htmlFor="register-photo"
          required
          hint="A link to your profile picture. Used as your avatar across Kindora."
        >
          <Input
            id="register-photo"
            type="url"
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
            placeholder="https://example.com/photo.jpg"
            required
          />
        </Field>

        <Field
          label="Password"
          htmlFor="register-password"
          required
          hint="Minimum 6 characters, including uppercase and lowercase letters."
        >
          <div className="relative">
            <ShieldCheck
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-2"
            />
            <Input
              id="register-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              minLength={6}
              required
              className="pl-11 pr-11"
            />
            {passwordLooksValid && (
              <CheckCircle
                size={17}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-600"
              />
            )}
          </div>
        </Field>

        <Button
          type="submit"
          disabled={loading}
          block
          size="lg"
          className="mt-1"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Creating Account…
            </>
          ) : (
            <>
              <LogIn size={17} />
              Create Account
            </>
          )}
        </Button>
      </form>
    </AuthShell>
  );
}
