import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export const useStaff = () => {
  const [staff, setStaff] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    supabase.from("staff").select("*").then(({ data }) => {
      if (!mounted) return;
      setStaff(data ?? []);
      setLoading(false);
    });

    const sub = supabase
      .channel("public:staff")
      .on("postgres_changes", { event: "*", schema: "public", table: "staff" }, () => {
        supabase.from("staff").select("*").then(({ data }) => setStaff(data ?? []));
      })
      .subscribe();

    return () => {
      mounted = false;
      sub.unsubscribe();
    };
  }, []);

  return { staff, loading };
};
