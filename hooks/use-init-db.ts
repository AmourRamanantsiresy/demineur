import { sqliteUtilities } from "@/utilities/sqlite-utilities";
import { useEffect } from "react";

export const useInitDb = () => {
  useEffect(() => {
    sqliteUtilities.initTables();
  }, []);
};
