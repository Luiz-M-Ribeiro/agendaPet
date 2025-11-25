import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export const useAppointments = (date?: string, staffId?: string) => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    let q = supabase.from("agendamentos").select("*");

    if (date) q = q.eq("data", date);
    if (staffId) q = q.eq("staff_id", staffId);

    const { data, error } = await q.order("hora", { ascending: true });

    if (error) {
      console.error("Erro ao carregar agendamentos:", error);
    }

    setAppointments(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();

    const chan = supabase
      .channel("agendamentos-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "agendamentos",
        },
        () => load()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(chan);
    };
  }, [date, staffId]);

  return { appointments, loading, reload: load };
};
