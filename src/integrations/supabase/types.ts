export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          created_at: string
          detail: string | null
          entity: string | null
          id: string
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          detail?: string | null
          entity?: string | null
          id?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          detail?: string | null
          entity?: string | null
          id?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      admin_audit_log: {
        Row: {
          action: string
          actor_user_id: string
          created_at: string
          details: NonNullable<Json>
          id: string
          target_resource: string | null
          target_user_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_resource?: string | null
          target_user_id?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_user_id?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_resource?: string | null
          target_user_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      ai_reports: {
        Row: {
          generated_at: string | null
          id: string
          inputs_hash: string | null
          pension_gap: number | null
          readiness_score: number | null
          report_json: Json | null
          top_business_ideas: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          generated_at?: string | null
          id?: string
          inputs_hash?: string | null
          pension_gap?: number | null
          readiness_score?: number | null
          report_json?: Json | null
          top_business_ideas?: Json | null
          user_id: string
        }
        Update: {
          generated_at?: string | null
          id?: string
          inputs_hash?: string | null
          pension_gap?: number | null
          readiness_score?: number | null
          report_json?: Json | null
          top_business_ideas?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      ai_usage_quotas: {
        Row: {
          daily_count: number
          daily_window: string
          function_name: string
          monthly_count: number
          monthly_window: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          daily_count?: number
          daily_window: string
          function_name: string
          monthly_count?: number
          monthly_window: string
          updated_at?: string
          user_id: string
        }
        Update: {
          daily_count?: number
          daily_window?: string
          function_name?: string
          monthly_count?: number
          monthly_window?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      business_ideas: {
        Row: {
          created_at: string | null
          description: string | null
          gamma_deck_url: string | null
          id: string
          idea_title: string
          projected_monthly_income: number | null
          status: string | null
          user_id: string
          viability_checked_at: string | null
          viability_notes: Json | null
          viability_score: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          gamma_deck_url?: string | null
          id?: string
          idea_title: string
          projected_monthly_income?: number | null
          status?: string | null
          user_id: string
          viability_checked_at?: string | null
          viability_notes?: Json | null
          viability_score?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          gamma_deck_url?: string | null
          id?: string
          idea_title?: string
          projected_monthly_income?: number | null
          status?: string | null
          user_id?: string
          viability_checked_at?: string | null
          viability_notes?: Json | null
          viability_score?: number | null
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      client_errors: {
        Row: {
          app_version: string | null
          created_at: string
          id: string
          message: string
          route: string | null
          stack: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          app_version?: string | null
          created_at?: string
          id?: string
          message: string
          route?: string | null
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          app_version?: string | null
          created_at?: string
          id?: string
          message?: string
          route?: string | null
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      email_log: {
        Row: {
          email_type: string
          id: string
          sent_at: string
          subject: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          email_type: string
          id?: string
          sent_at?: string
          subject: string
          user_id: string
        }
        Update: {
          email_type?: string
          id?: string
          sent_at?: string
          subject?: string
          user_id?: string
        }
        Relationships: []
      }
      events_announcements: {
        Row: {
          created_at: string | null
          date: string
          description: string | null
          id: string
          is_active: boolean | null
          link: string | null
          publish_at: string | null
          sector: string[] | null
          target_countries: string[] | null
          target_languages: string[] | null
          target_roles: Database["public"]["Enums"]["app_role"][] | null
          title: string
          type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          link?: string | null
          publish_at?: string | null
          sector?: string[] | null
          target_countries?: string[] | null
          target_languages?: string[] | null
          target_roles?: Database["public"]["Enums"]["app_role"][] | null
          title: string
          type?: string | null
        }
        Update: {
          created_at?: string | null
          date?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          link?: string | null
          publish_at?: string | null
          sector?: string[] | null
          target_countries?: string[] | null
          target_languages?: string[] | null
          target_roles?: Database["public"]["Enums"]["app_role"][] | null
          title?: string
          type?: string | null
        }
        Relationships: []
      }
      goal_milestones: {
        Row: {
          completed: boolean
          created_at: string
          goal_id: string
          id: string
          target_date: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          created_at?: string
          goal_id: string
          id?: string
          target_date?: string | null
          title: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          goal_id?: string
          id?: string
          target_date?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "goal_milestones_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "retirement_goals"
            referencedColumns: ["id"]
          },
        ]
      }
      habit_completions: {
        Row: {
          completed_on: string
          created_at: string
          habit_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_on?: string
          created_at?: string
          habit_id: string
          id?: string
          user_id: string
        }
        Update: {
          completed_on?: string
          created_at?: string
          habit_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "habit_completions_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
        ]
      }
      habits: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          icon: string | null
          id: string
          is_archived: boolean
          target_per_week: number
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_archived?: boolean
          target_per_week?: number
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_archived?: boolean
          target_per_week?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      lessons: {
        Row: {
          created_at: string
          duration_minutes: number
          grade_level: string | null
          id: string
          quiz: NonNullable<Json>
          sections: NonNullable<Json>
          status: string
          subject: string
          summary: string | null
          title: string
          topic: string
          updated_at: string
          user_id: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_minutes?: number
          grade_level?: string | null
          id?: string
          quiz?: NonNullable<Json>
          sections?: NonNullable<Json>
          status?: string
          subject: string
          summary?: string | null
          title: string
          topic: string
          updated_at?: string
          user_id: string
          video_url?: string | null
        }
        Update: {
          created_at?: string
          duration_minutes?: number
          grade_level?: string | null
          id?: string
          quiz?: NonNullable<Json>
          sections?: NonNullable<Json>
          status?: string
          subject?: string
          summary?: string | null
          title?: string
          topic?: string
          updated_at?: string
          user_id?: string
          video_url?: string | null
        }
        Relationships: []
      }
      live_sessions: {
        Row: {
          attendee_count: number
          created_at: string
          description: string | null
          duration_minutes: number
          id: string
          room_name: string
          room_url: string
          scheduled_at: string
          status: string
          subject: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attendee_count?: number
          created_at?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          room_name: string
          room_url: string
          scheduled_at: string
          status?: string
          subject?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attendee_count?: number
          created_at?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          room_name?: string
          room_url?: string
          scheduled_at?: string
          status?: string
          subject?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      metric_logs: {
        Row: {
          created_at: string
          id: string
          logged_at: string
          metric_type: string
          note: string | null
          user_id: string
          value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          logged_at?: string
          metric_type: string
          note?: string | null
          user_id: string
          value: number
        }
        Update: {
          created_at?: string
          id?: string
          logged_at?: string
          metric_type?: string
          note?: string | null
          user_id?: string
          value?: number
        }
        Relationships: []
      }
      page_events: {
        Row: {
          created_at: string
          id: string
          route: string
          session_id: string | null
          tab: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          route: string
          session_id?: string | null
          tab?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          route?: string
          session_id?: string | null
          tab?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          age: number | null
          ajo_savings: number | null
          assessment_completed_at: string | null
          business_interests: Json | null
          country: string
          created_at: string | null
          currency: string
          current_salary: number | null
          dependents: number | null
          full_name: string | null
          grade_level: string | null
          has_pension: boolean
          id: string
          income_structure: string
          inflation_scenario: string
          language: string
          milestone_25_hit: boolean
          milestone_50_hit: boolean
          milestone_75_hit: boolean
          monthly_expenses: number | null
          pension_balance_verified: number | null
          pension_fund_administrator: string | null
          pension_last_contribution: string | null
          pension_projection: number | null
          primary_activity: string | null
          region: string | null
          retirement_income_target: number | null
          score_inputs_hash: string | null
          sector: string | null
          skills: Json | null
          updated_at: string | null
          user_id: string
          years_in_service: number | null
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          ajo_savings?: number | null
          assessment_completed_at?: string | null
          business_interests?: Json | null
          country?: string
          created_at?: string | null
          currency?: string
          current_salary?: number | null
          dependents?: number | null
          full_name?: string | null
          grade_level?: string | null
          has_pension?: boolean
          id?: string
          income_structure?: string
          inflation_scenario?: string
          language?: string
          milestone_25_hit?: boolean
          milestone_50_hit?: boolean
          milestone_75_hit?: boolean
          monthly_expenses?: number | null
          pension_balance_verified?: number | null
          pension_fund_administrator?: string | null
          pension_last_contribution?: string | null
          pension_projection?: number | null
          primary_activity?: string | null
          region?: string | null
          retirement_income_target?: number | null
          score_inputs_hash?: string | null
          sector?: string | null
          skills?: Json | null
          updated_at?: string | null
          user_id: string
          years_in_service?: number | null
        }
        Update: {
          age?: number | null
          ajo_savings?: number | null
          assessment_completed_at?: string | null
          business_interests?: Json | null
          country?: string
          created_at?: string | null
          currency?: string
          current_salary?: number | null
          dependents?: number | null
          full_name?: string | null
          grade_level?: string | null
          has_pension?: boolean
          id?: string
          income_structure?: string
          inflation_scenario?: string
          language?: string
          milestone_25_hit?: boolean
          milestone_50_hit?: boolean
          milestone_75_hit?: boolean
          monthly_expenses?: number | null
          pension_balance_verified?: number | null
          pension_fund_administrator?: string | null
          pension_last_contribution?: string | null
          pension_projection?: number | null
          primary_activity?: string | null
          region?: string | null
          retirement_income_target?: number | null
          score_inputs_hash?: string | null
          sector?: string | null
          skills?: Json | null
          updated_at?: string | null
          user_id?: string
          years_in_service?: number | null
        }
        Relationships: []
      }
      project_budgets: {
        Row: {
          ai_analysis: Json | null
          cost_items: NonNullable<Json>
          created_at: string
          description: string | null
          id: string
          last_analysis_at: string | null
          last_inflation_rate: number | null
          linked_idea_id: string | null
          project_name: string
          timeline_months: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: Json | null
          cost_items?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          last_analysis_at?: string | null
          last_inflation_rate?: number | null
          linked_idea_id?: string | null
          project_name: string
          timeline_months?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_analysis?: Json | null
          cost_items?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          last_analysis_at?: string | null
          last_inflation_rate?: number | null
          linked_idea_id?: string | null
          project_name?: string
          timeline_months?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          count: number
          created_at: string
          fn: string
          id: string
          user_id: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          created_at?: string
          fn: string
          id?: string
          user_id: string
          window_start: string
        }
        Update: {
          count?: number
          created_at?: string
          fn?: string
          id?: string
          user_id?: string
          window_start?: string
        }
        Relationships: []
      }
      retirement_goals: {
        Row: {
          category: string
          created_at: string
          current_amount: number
          id: string
          notes: string | null
          target_amount: number | null
          target_date: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          current_amount?: number
          id?: string
          notes?: string | null
          target_amount?: number | null
          target_date?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          current_amount?: number
          id?: string
          notes?: string | null
          target_amount?: number | null
          target_date?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      savings_plans: {
        Row: {
          ai_recommendations: Json | null
          business_income_projection: number | null
          created_at: string
          current_savings: number | null
          desired_retirement_income: number | null
          emergency_fund_goal: number | null
          id: string
          last_inflation_check: string | null
          last_inflation_rate: number | null
          monthly_savings_target: number | null
          updated_at: string
          user_id: string
          years_horizon: number | null
        }
        ComputedFields: never
        Insert: {
          ai_recommendations?: Json | null
          business_income_projection?: number | null
          created_at?: string
          current_savings?: number | null
          desired_retirement_income?: number | null
          emergency_fund_goal?: number | null
          id?: string
          last_inflation_check?: string | null
          last_inflation_rate?: number | null
          monthly_savings_target?: number | null
          updated_at?: string
          user_id: string
          years_horizon?: number | null
        }
        Update: {
          ai_recommendations?: Json | null
          business_income_projection?: number | null
          created_at?: string
          current_savings?: number | null
          desired_retirement_income?: number | null
          emergency_fund_goal?: number | null
          id?: string
          last_inflation_check?: string | null
          last_inflation_rate?: number | null
          monthly_savings_target?: number | null
          updated_at?: string
          user_id?: string
          years_horizon?: number | null
        }
        Relationships: []
      }
      tasks: {
        Row: {
          completed: boolean
          completed_at: string | null
          created_at: string
          due_date: string | null
          id: string
          notes: string | null
          priority: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          priority?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          priority?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_documents: {
        Row: {
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          uploaded_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          uploaded_at?: string
          user_id: string
        }
        Update: {
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_metrics: {
        Row: {
          anxiety_score: number | null
          businesses_launched: number | null
          id: string
          last_updated: string | null
          side_income: number | null
          students_enrolled: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anxiety_score?: number | null
          businesses_launched?: number | null
          id?: string
          last_updated?: string | null
          side_income?: number | null
          students_enrolled?: number | null
          user_id: string
        }
        Update: {
          anxiety_score?: number | null
          businesses_launched?: number | null
          id?: string
          last_updated?: string | null
          side_income?: number | null
          students_enrolled?: number | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      worksheets: {
        Row: {
          answer_key: NonNullable<Json>
          created_at: string
          difficulty: string
          grade_level: string | null
          id: string
          instructions: string | null
          question_count: number
          questions: NonNullable<Json>
          subject: string
          title: string
          topic: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer_key?: NonNullable<Json>
          created_at?: string
          difficulty?: string
          grade_level?: string | null
          id?: string
          instructions?: string | null
          question_count?: number
          questions?: NonNullable<Json>
          subject: string
          title: string
          topic: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answer_key?: NonNullable<Json>
          created_at?: string
          difficulty?: string
          grade_level?: string | null
          id?: string
          instructions?: string | null
          question_count?: number
          questions?: NonNullable<Json>
          subject?: string
          title?: string
          topic?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_activity_log: {
        Args: {
          _days?: number
          _limit?: number
          _offset?: number
          _search?: string
        }
        Returns: {
          action: string
          created_at: string
          detail: string
          email: string
          entity: string
          full_name: string
          id: string
          user_id: string
        }[]
      }
      admin_ai_usage: {
        Args: Record<PropertyKey, never>
        Returns: {
          daily_limit: number
          daily_remaining: number
          daily_used: number
          email: string
          function_name: string
          monthly_limit: number
          monthly_remaining: number
          monthly_used: number
          updated_at: string
          user_id: string
        }[]
      }
      admin_list_users: {
        Args: { _limit?: number; _offset?: number; _search?: string }
        Returns: {
          country: string
          created_at: string
          email: string
          full_name: string
          language: string
          roles: string[]
          user_id: string
        }[]
      }
      admin_metrics: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_observability: { Args: { _days?: number }; Returns: Json }
      admin_record_account_action: {
        Args: {
          _action: string
          _actor_user_id: string
          _details?: Json
          _target_user_id: string
        }
        Returns: undefined
      }
      admin_set_role: {
        Args: {
          _grant: boolean
          _role: Database["public"]["Enums"]["app_role"]
          _target_user: string
        }
        Returns: undefined
      }
      consume_ai_usage_quota: {
        Args: { _fn: string; _user_id: string }
        Returns: {
          allowed: boolean
          daily_limit: number
          daily_used: number
          monthly_limit: number
          monthly_used: number
        }[]
      }
      event_is_visible: {
        Args: { _event_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      rate_limit_hit: {
        Args: {
          _fn: string
          _limit: number
          _user_id: string
          _window_seconds: number
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
