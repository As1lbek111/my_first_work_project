import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type LoginInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const TOKEN_KEY = "adminToken";

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function useAuth() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [token, setTokenState] = useState<string | null>(getAuthToken());

  const setToken = (newToken: string | null) => {
    if (newToken) {
      localStorage.setItem(TOKEN_KEY, newToken);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
    setTokenState(newToken);
  };

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginInput) => {
      const res = await fetch(api.auth.login.path, {
        method: api.auth.login.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      if (!res.ok) {
        if (res.status === 401) throw new Error("Invalid username or password");
        throw new Error("Login failed");
      }

      const data = api.auth.login.responses[200].parse(await res.json());
      return data;
    },
    onSuccess: (data) => {
      setToken(data.token);
      queryClient.invalidateQueries({ queryKey: [api.auth.verify.path] });
      toast({
        title: "Welcome back",
        description: "You have successfully logged in.",
      });
      setLocation("/admin");
    },
    onError: (error: Error) => {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const verifyQuery = useQuery({
    queryKey: [api.auth.verify.path],
    queryFn: async () => {
      const currentToken = getAuthToken();
      if (!currentToken) return null;

      const res = await fetch(api.auth.verify.path, {
        headers: { Authorization: `Bearer ${currentToken}` },
      });

      if (!res.ok) {
        setToken(null);
        return null;
      }
      return api.auth.verify.responses[200].parse(await res.json());
    },
    retry: false,
    staleTime: Infinity,
  });

  const logout = () => {
    setToken(null);
    queryClient.invalidateQueries({ queryKey: [api.auth.verify.path] });
    setLocation("/login");
    toast({
      title: "Logged out",
      description: "You have been securely logged out.",
    });
  };

  return {
    token,
    isAuthenticated: !!token && !!verifyQuery.data?.success,
    isLoading: verifyQuery.isLoading,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    logout,
  };
}
