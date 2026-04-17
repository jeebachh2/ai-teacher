import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";

export function useAuth() {
  const {
    login,
    clear,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    identity,
  } = useInternetIdentity();
  const queryClient = useQueryClient();

  const handleLogin = () => {
    if (!isAuthenticated) login();
  };

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  const currentPrincipal = identity?.getPrincipal();

  const isAuthor = (authorPrincipal: { toString(): string }): boolean => {
    if (!identity) return false;
    return authorPrincipal.toString() === identity.getPrincipal().toString();
  };

  return {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    identity,
    currentPrincipal,
    isAuthor,
    login: handleLogin,
    logout: handleLogout,
  };
}
