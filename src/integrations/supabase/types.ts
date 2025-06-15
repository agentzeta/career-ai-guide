export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      internship_applications: {
        Row: {
          achievements: string | null
          college: string | null
          country: string | null
          cover_letter: string | null
          created_at: string
          current_location: string | null
          custom_skills: string | null
          email: string
          expected_graduation: string | null
          extracurriculars: string | null
          full_name: string
          github: string | null
          hackathons: string | null
          highest_education: string | null
          hours_per_day: string | null
          id: string
          open_to_ai: boolean | null
          open_to_other_opportunities: boolean | null
          open_to_relocation: boolean | null
          open_to_short_projects: boolean | null
          open_to_web3: boolean | null
          phone: string | null
          preferred_industry: string | null
          preferred_job_area: string | null
          preferred_location: string | null
          previous_internships: string | null
          projects: string | null
          projects_showcase_url: string | null
          resume_url: string | null
          selected_skills: string[] | null
          special_circumstances: string | null
          updated_at: string
          user_id: string
          will_work_pro_bono: string | null
          work_preference: string | null
        }
        Insert: {
          achievements?: string | null
          college?: string | null
          country?: string | null
          cover_letter?: string | null
          created_at?: string
          current_location?: string | null
          custom_skills?: string | null
          email: string
          expected_graduation?: string | null
          extracurriculars?: string | null
          full_name: string
          github?: string | null
          hackathons?: string | null
          highest_education?: string | null
          hours_per_day?: string | null
          id?: string
          open_to_ai?: boolean | null
          open_to_other_opportunities?: boolean | null
          open_to_relocation?: boolean | null
          open_to_short_projects?: boolean | null
          open_to_web3?: boolean | null
          phone?: string | null
          preferred_industry?: string | null
          preferred_job_area?: string | null
          preferred_location?: string | null
          previous_internships?: string | null
          projects?: string | null
          projects_showcase_url?: string | null
          resume_url?: string | null
          selected_skills?: string[] | null
          special_circumstances?: string | null
          updated_at?: string
          user_id: string
          will_work_pro_bono?: string | null
          work_preference?: string | null
        }
        Update: {
          achievements?: string | null
          college?: string | null
          country?: string | null
          cover_letter?: string | null
          created_at?: string
          current_location?: string | null
          custom_skills?: string | null
          email?: string
          expected_graduation?: string | null
          extracurriculars?: string | null
          full_name?: string
          github?: string | null
          hackathons?: string | null
          highest_education?: string | null
          hours_per_day?: string | null
          id?: string
          open_to_ai?: boolean | null
          open_to_other_opportunities?: boolean | null
          open_to_relocation?: boolean | null
          open_to_short_projects?: boolean | null
          open_to_web3?: boolean | null
          phone?: string | null
          preferred_industry?: string | null
          preferred_job_area?: string | null
          preferred_location?: string | null
          previous_internships?: string | null
          projects?: string | null
          projects_showcase_url?: string | null
          resume_url?: string | null
          selected_skills?: string[] | null
          special_circumstances?: string | null
          updated_at?: string
          user_id?: string
          will_work_pro_bono?: string | null
          work_preference?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          onboarding_completed: boolean
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          onboarding_completed?: boolean
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          onboarding_completed?: boolean
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
