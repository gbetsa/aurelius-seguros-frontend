import { useEffect, useState } from "react";
import { onAuthStateChanged, getIdTokenResult } from "firebase/auth";
import { auth } from "../firebase";

export function useAuth() {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setIsAuthenticated(false);
        setLoading(false);
        return;
      }

      try {
        const tokenResult = await getIdTokenResult(user, true); // força renovação se necessário
        const expiration = new Date(tokenResult.expirationTime).getTime();
        const now = Date.now();
        const valid = expiration > now;

        setIsAuthenticated(valid);
      } catch (err) {
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return { isAuthenticated, loading };
}
