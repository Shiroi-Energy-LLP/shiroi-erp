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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          activity_type: string
          body: string | null
          created_at: string
          duration_minutes: number | null
          id: string
          metadata: Json | null
          occurred_at: string
          owner_id: string | null
          title: string | null
          updated_at: string
        }
        Insert: {
          activity_type: string
          body?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          metadata?: Json | null
          occurred_at?: string
          owner_id?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          activity_type?: string
          body?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          metadata?: Json | null
          occurred_at?: string
          owner_id?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "activities_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      activity_associations: {
        Row: {
          activity_id: string
          created_at: string
          entity_id: string
          entity_type: string
          id: string
        }
        Insert: {
          activity_id: string
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
        }
        Update: {
          activity_id?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_associations_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          }
        ]
      }
      attendance: {
        Row: {
          check_in_time: string | null
          check_out_time: string | null
          created_at: string
          date: string
          employee_id: string
          id: string
          marked_by: string | null
          notes: string | null
          status: string
          updated_at: string
        }
        Insert: {
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string
          date: string
          employee_id: string
          id?: string
          marked_by?: string | null
          notes?: string | null
          status: string
          updated_at?: string
        }
        Update: {
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string
          date?: string
          employee_id?: string
          id?: string
          marked_by?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_marked_by_fkey"
            columns: ["marked_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_marked_by_fkey"
            columns: ["marked_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      attendance_corrections: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          corrected_value: number
          correction_month: string
          correction_reason: string
          created_at: string
          employee_id: string
          field_corrected: string
          id: string
          original_value: number
          rejected_reason: string | null
          requested_by: string
          status: string
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          corrected_value: number
          correction_month: string
          correction_reason: string
          created_at?: string
          employee_id: string
          field_corrected: string
          id?: string
          original_value: number
          rejected_reason?: string | null
          requested_by: string
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          corrected_value?: number
          correction_month?: string
          correction_reason?: string
          created_at?: string
          employee_id?: string
          field_corrected?: string
          id?: string
          original_value?: number
          rejected_reason?: string | null
          requested_by?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_corrections_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_corrections_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_corrections_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_corrections_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_corrections_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_corrections_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      bill_clearing_packages: {
        Row: {
          approved_at: string | null
          approved_by_finance: string | null
          created_at: string
          dc_included: boolean
          grn_included: boolean
          id: string
          milestone_reference: string | null
          notes: string | null
          package_number: string
          payment_released: boolean
          payment_released_at: string | null
          pdf_storage_path: string | null
          po_included: boolean
          project_id: string
          purchase_order_id: string
          submitted_by: string
          vendor_invoice_amount: number | null
          vendor_invoice_date: string | null
          vendor_invoice_included: boolean
          vendor_invoice_number: string | null
          vendor_invoice_storage_path: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by_finance?: string | null
          created_at?: string
          dc_included?: boolean
          grn_included?: boolean
          id?: string
          milestone_reference?: string | null
          notes?: string | null
          package_number: string
          payment_released?: boolean
          payment_released_at?: string | null
          pdf_storage_path?: string | null
          po_included?: boolean
          project_id: string
          purchase_order_id: string
          submitted_by: string
          vendor_invoice_amount?: number | null
          vendor_invoice_date?: string | null
          vendor_invoice_included?: boolean
          vendor_invoice_number?: string | null
          vendor_invoice_storage_path?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by_finance?: string | null
          created_at?: string
          dc_included?: boolean
          grn_included?: boolean
          id?: string
          milestone_reference?: string | null
          notes?: string | null
          package_number?: string
          payment_released?: boolean
          payment_released_at?: string | null
          pdf_storage_path?: string | null
          po_included?: boolean
          project_id?: string
          purchase_order_id?: string
          submitted_by?: string
          vendor_invoice_amount?: number | null
          vendor_invoice_date?: string | null
          vendor_invoice_included?: boolean
          vendor_invoice_number?: string | null
          vendor_invoice_storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bill_clearing_packages_approved_by_finance_fkey"
            columns: ["approved_by_finance"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bill_clearing_packages_approved_by_finance_fkey"
            columns: ["approved_by_finance"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bill_clearing_packages_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bill_clearing_packages_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bill_clearing_packages_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bill_clearing_packages_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      blacklisted_phones: {
        Row: {
          blacklisted_at: string
          blacklisted_by: string
          id: string
          notes: string | null
          phone: string
          reason: string
        }
        Insert: {
          blacklisted_at?: string
          blacklisted_by: string
          id?: string
          notes?: string | null
          phone: string
          reason: string
        }
        Update: {
          blacklisted_at?: string
          blacklisted_by?: string
          id?: string
          notes?: string | null
          phone?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "blacklisted_phones_blacklisted_by_fkey"
            columns: ["blacklisted_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blacklisted_phones_blacklisted_by_fkey"
            columns: ["blacklisted_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      bom_actual_vs_budgetary: {
        Row: {
          actual_qty: number | null
          actual_total_cost: number | null
          actual_unit_cost: number | null
          budgetary_qty: number | null
          budgetary_total_cost: number | null
          budgetary_unit_cost: number | null
          category: string
          correction_factor: number | null
          id: string
          project_id: string
          recorded_at: string
          updated_at: string
        }
        Insert: {
          actual_qty?: number | null
          actual_total_cost?: number | null
          actual_unit_cost?: number | null
          budgetary_qty?: number | null
          budgetary_total_cost?: number | null
          budgetary_unit_cost?: number | null
          category: string
          correction_factor?: number | null
          id?: string
          project_id: string
          recorded_at?: string
          updated_at?: string
        }
        Update: {
          actual_qty?: number | null
          actual_total_cost?: number | null
          actual_unit_cost?: number | null
          budgetary_qty?: number | null
          budgetary_total_cost?: number | null
          budgetary_unit_cost?: number | null
          category?: string
          correction_factor?: number | null
          id?: string
          project_id?: string
          recorded_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bom_actual_vs_budgetary_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      bom_correction_factor_updates: {
        Row: {
          correction_factor_id: string
          cost_variance_id: string
          created_at: string
          data_points_after: number
          data_points_before: number
          id: string
          new_factor: number
          previous_factor: number
          project_id: string
        }
        Insert: {
          correction_factor_id: string
          cost_variance_id: string
          created_at?: string
          data_points_after: number
          data_points_before: number
          id?: string
          new_factor: number
          previous_factor: number
          project_id: string
        }
        Update: {
          correction_factor_id?: string
          cost_variance_id?: string
          created_at?: string
          data_points_after?: number
          data_points_before?: number
          id?: string
          new_factor?: number
          previous_factor?: number
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bom_correction_factor_updates_correction_factor_id_fkey"
            columns: ["correction_factor_id"]
            isOneToOne: false
            referencedRelation: "bom_correction_factors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bom_correction_factor_updates_cost_variance_id_fkey"
            columns: ["cost_variance_id"]
            isOneToOne: false
            referencedRelation: "project_cost_variances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bom_correction_factor_updates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      bom_correction_factors: {
        Row: {
          correction_factor: number
          created_at: string
          data_points_count: number
          effective_from: string
          flagged_for_review: boolean
          id: string
          is_active: boolean
          item_category: string
          last_updated_from_project_id: string | null
          override_count: number
          override_rate_pct: number
          segment: Database["public"]["Enums"]["customer_segment"] | null
          system_type: Database["public"]["Enums"]["system_type"] | null
          updated_at: string
        }
        Insert: {
          correction_factor: number
          created_at?: string
          data_points_count?: number
          effective_from?: string
          flagged_for_review?: boolean
          id?: string
          is_active?: boolean
          item_category: string
          last_updated_from_project_id?: string | null
          override_count?: number
          override_rate_pct?: number
          segment?: Database["public"]["Enums"]["customer_segment"] | null
          system_type?: Database["public"]["Enums"]["system_type"] | null
          updated_at?: string
        }
        Update: {
          correction_factor?: number
          created_at?: string
          data_points_count?: number
          effective_from?: string
          flagged_for_review?: boolean
          id?: string
          is_active?: boolean
          item_category?: string
          last_updated_from_project_id?: string | null
          override_count?: number
          override_rate_pct?: number
          segment?: Database["public"]["Enums"]["customer_segment"] | null
          system_type?: Database["public"]["Enums"]["system_type"] | null
          updated_at?: string
        }
        Relationships: []
      }
      bug_reports: {
        Row: {
          category: Database["public"]["Enums"]["bug_report_category"]
          created_at: string
          description: string
          id: string
          page_url: string | null
          resolved_at: string | null
          severity: Database["public"]["Enums"]["bug_report_severity"]
          status: Database["public"]["Enums"]["bug_report_status"]
          user_agent: string | null
          user_id: string
        }
        Insert: {
          category: Database["public"]["Enums"]["bug_report_category"]
          created_at?: string
          description: string
          id?: string
          page_url?: string | null
          resolved_at?: string | null
          severity: Database["public"]["Enums"]["bug_report_severity"]
          status?: Database["public"]["Enums"]["bug_report_status"]
          user_agent?: string | null
          user_id: string
        }
        Update: {
          category?: Database["public"]["Enums"]["bug_report_category"]
          created_at?: string
          description?: string
          id?: string
          page_url?: string | null
          resolved_at?: string | null
          severity?: Database["public"]["Enums"]["bug_report_severity"]
          status?: Database["public"]["Enums"]["bug_report_status"]
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bug_reports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      channel_partner_leads: {
        Row: {
          channel_partner_id: string
          commission_amount: number | null
          commission_paid: boolean
          commission_paid_at: string | null
          created_at: string
          id: string
          lead_id: string
          referred_at: string
          tds_deducted: number | null
        }
        Insert: {
          channel_partner_id: string
          commission_amount?: number | null
          commission_paid?: boolean
          commission_paid_at?: string | null
          created_at?: string
          id?: string
          lead_id: string
          referred_at?: string
          tds_deducted?: number | null
        }
        Update: {
          channel_partner_id?: string
          commission_amount?: number | null
          commission_paid?: boolean
          commission_paid_at?: string | null
          created_at?: string
          id?: string
          lead_id?: string
          referred_at?: string
          tds_deducted?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "channel_partner_leads_channel_partner_id_fkey"
            columns: ["channel_partner_id"]
            isOneToOne: false
            referencedRelation: "channel_partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_partner_leads_channel_partner_id_fkey"
            columns: ["channel_partner_id"]
            isOneToOne: false
            referencedRelation: "channel_partners_safe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_partner_leads_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          }
          ]
      }
      channel_partners: {
        Row: {
          agreement_end_date: string | null
          agreement_start_date: string | null
          agreement_storage_path: string | null
          annual_commission_ytd: number
          bank_account_number: string | null
          bank_ifsc: string | null
          commission_rate: number
          commission_type: string
          contact_person: string
          created_at: string
          default_commission_pct: number | null
          deleted_at: string | null
          email: string | null
          id: string
          is_active: boolean
          is_internal: boolean
          leads_converted_count: number
          leads_referred_count: number
          lifetime_commission: number | null
          lifetime_referrals: number | null
          pan_number: string | null
          partner_name: string
          partner_type: string
          phone: string
          portal_token: string | null
          tds_applicable: boolean
          total_commission_paid: number
          updated_at: string
          whatsapp: string | null
        }
        Insert: {
          agreement_end_date?: string | null
          agreement_start_date?: string | null
          agreement_storage_path?: string | null
          annual_commission_ytd?: number
          bank_account_number?: string | null
          bank_ifsc?: string | null
          commission_rate: number
          commission_type: string
          contact_person: string
          created_at?: string
          default_commission_pct?: number | null
          deleted_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          is_internal?: boolean
          leads_converted_count?: number
          leads_referred_count?: number
          lifetime_commission?: number | null
          lifetime_referrals?: number | null
          pan_number?: string | null
          partner_name: string
          partner_type: string
          phone: string
          portal_token?: string | null
          tds_applicable?: boolean
          total_commission_paid?: number
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          agreement_end_date?: string | null
          agreement_start_date?: string | null
          agreement_storage_path?: string | null
          annual_commission_ytd?: number
          bank_account_number?: string | null
          bank_ifsc?: string | null
          commission_rate?: number
          commission_type?: string
          contact_person?: string
          created_at?: string
          default_commission_pct?: number | null
          deleted_at?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          is_internal?: boolean
          leads_converted_count?: number
          leads_referred_count?: number
          lifetime_commission?: number | null
          lifetime_referrals?: number | null
          pan_number?: string | null
          partner_name?: string
          partner_type?: string
          phone?: string
          portal_token?: string | null
          tds_applicable?: boolean
          total_commission_paid?: number
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      commissioning_reports: {
        Row: {
          ac_frequency_hz: number | null
          ac_voltage_v: number | null
          app_download_assisted: boolean
          commissioning_date: string
          created_at: string
          customer_explained: boolean
          customer_name_signed: string | null
          customer_signed_at: string | null
          dc_current_a: number | null
          dc_voltage_v: number | null
          earth_resistance_ohm: number | null
          engineer_signature_path: string | null
          generation_confirmed: boolean
          id: string
          initial_reading_kwh: number
          insulation_resistance_mohm: number | null
          inverter_serial_number: string | null
          monitoring_login: string | null
          monitoring_password: string | null
          monitoring_portal_link: string | null
          notes: string | null
          panel_count_installed: number
          performance_ratio_pct: number | null
          prepared_by: string
          project_id: string
          qc_gate3_inspection_id: string | null
          signature_method: string | null
          signature_storage_path: string | null
          signed_pdf_path: string | null
          status: string
          string_test_data: Json | null
          system_size_kwp: number
          unsigned_pdf_path: string | null
          updated_at: string
          witnessed_by: string | null
        }
        Insert: {
          ac_frequency_hz?: number | null
          ac_voltage_v?: number | null
          app_download_assisted?: boolean
          commissioning_date: string
          created_at?: string
          customer_explained?: boolean
          customer_name_signed?: string | null
          customer_signed_at?: string | null
          dc_current_a?: number | null
          dc_voltage_v?: number | null
          earth_resistance_ohm?: number | null
          engineer_signature_path?: string | null
          generation_confirmed?: boolean
          id?: string
          initial_reading_kwh?: number
          insulation_resistance_mohm?: number | null
          inverter_serial_number?: string | null
          monitoring_login?: string | null
          monitoring_password?: string | null
          monitoring_portal_link?: string | null
          notes?: string | null
          panel_count_installed: number
          performance_ratio_pct?: number | null
          prepared_by: string
          project_id: string
          qc_gate3_inspection_id?: string | null
          signature_method?: string | null
          signature_storage_path?: string | null
          signed_pdf_path?: string | null
          status?: string
          string_test_data?: Json | null
          system_size_kwp: number
          unsigned_pdf_path?: string | null
          updated_at?: string
          witnessed_by?: string | null
        }
        Update: {
          ac_frequency_hz?: number | null
          ac_voltage_v?: number | null
          app_download_assisted?: boolean
          commissioning_date?: string
          created_at?: string
          customer_explained?: boolean
          customer_name_signed?: string | null
          customer_signed_at?: string | null
          dc_current_a?: number | null
          dc_voltage_v?: number | null
          earth_resistance_ohm?: number | null
          engineer_signature_path?: string | null
          generation_confirmed?: boolean
          id?: string
          initial_reading_kwh?: number
          insulation_resistance_mohm?: number | null
          inverter_serial_number?: string | null
          monitoring_login?: string | null
          monitoring_password?: string | null
          monitoring_portal_link?: string | null
          notes?: string | null
          panel_count_installed?: number
          performance_ratio_pct?: number | null
          prepared_by?: string
          project_id?: string
          qc_gate3_inspection_id?: string | null
          signature_method?: string | null
          signature_storage_path?: string | null
          signed_pdf_path?: string | null
          status?: string
          string_test_data?: Json | null
          system_size_kwp?: number
          unsigned_pdf_path?: string | null
          updated_at?: string
          witnessed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commissioning_reports_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissioning_reports_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissioning_reports_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissioning_reports_qc_gate3_inspection_id_fkey"
            columns: ["qc_gate3_inspection_id"]
            isOneToOne: false
            referencedRelation: "qc_gate_inspections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissioning_reports_witnessed_by_fkey"
            columns: ["witnessed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissioning_reports_witnessed_by_fkey"
            columns: ["witnessed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      companies: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          city: string | null
          company_size: string | null
          created_at: string
          gstin: string | null
          id: string
          industry: string | null
          name: string
          notes: string | null
          owner_id: string | null
          pan: string | null
          pincode: string | null
          segment: Database["public"]["Enums"]["customer_segment"]
          state: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          company_size?: string | null
          created_at?: string
          gstin?: string | null
          id?: string
          industry?: string | null
          name: string
          notes?: string | null
          owner_id?: string | null
          pan?: string | null
          pincode?: string | null
          segment?: Database["public"]["Enums"]["customer_segment"]
          state?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          company_size?: string | null
          created_at?: string
          gstin?: string | null
          id?: string
          industry?: string | null
          name?: string
          notes?: string | null
          owner_id?: string | null
          pan?: string | null
          pincode?: string | null
          segment?: Database["public"]["Enums"]["customer_segment"]
          state?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "companies_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      company_cashflow_snapshots: {
        Row: {
          active_projects_count: number
          created_at: string
          id: string
          invested_projects_count: number
          net_working_capital_deployed: number
          overdue_invoices_count: number
          overdue_invoices_value: number
          snapshot_date: string
          total_contracted_value: number
          total_invoiced: number
          total_outstanding: number
          total_paid_to_vendors: number
          total_received: number
          total_vendor_outstanding: number
        }
        Insert: {
          active_projects_count?: number
          created_at?: string
          id?: string
          invested_projects_count?: number
          net_working_capital_deployed?: number
          overdue_invoices_count?: number
          overdue_invoices_value?: number
          snapshot_date: string
          total_contracted_value?: number
          total_invoiced?: number
          total_outstanding?: number
          total_paid_to_vendors?: number
          total_received?: number
          total_vendor_outstanding?: number
        }
        Update: {
          active_projects_count?: number
          created_at?: string
          id?: string
          invested_projects_count?: number
          net_working_capital_deployed?: number
          overdue_invoices_count?: number
          overdue_invoices_value?: number
          snapshot_date?: string
          total_contracted_value?: number
          total_invoiced?: number
          total_outstanding?: number
          total_paid_to_vendors?: number
          total_received?: number
          total_vendor_outstanding?: number
        }
        Relationships: []
      }
      consultant_commission_payouts: {
        Row: {
          channel_partner_id: string
          created_at: string
          customer_payment_id: string
          gross_amount: number
          id: string
          lead_id: string
          net_amount: number
          notes: string | null
          paid_at: string | null
          paid_by: string | null
          payment_reference: string | null
          project_id: string
          status: string
          tds_amount: number
          tranche_pct: number
          updated_at: string
        }
        Insert: {
          channel_partner_id: string
          created_at?: string
          customer_payment_id: string
          gross_amount: number
          id?: string
          lead_id: string
          net_amount: number
          notes?: string | null
          paid_at?: string | null
          paid_by?: string | null
          payment_reference?: string | null
          project_id: string
          status?: string
          tds_amount?: number
          tranche_pct: number
          updated_at?: string
        }
        Update: {
          channel_partner_id?: string
          created_at?: string
          customer_payment_id?: string
          gross_amount?: number
          id?: string
          lead_id?: string
          net_amount?: number
          notes?: string | null
          paid_at?: string | null
          paid_by?: string | null
          payment_reference?: string | null
          project_id?: string
          status?: string
          tds_amount?: number
          tranche_pct?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultant_commission_payouts_channel_partner_id_fkey"
            columns: ["channel_partner_id"]
            isOneToOne: false
            referencedRelation: "channel_partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultant_commission_payouts_channel_partner_id_fkey"
            columns: ["channel_partner_id"]
            isOneToOne: false
            referencedRelation: "channel_partners_safe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultant_commission_payouts_customer_payment_id_fkey"
            columns: ["customer_payment_id"]
            isOneToOne: false
            referencedRelation: "customer_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultant_commission_payouts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultant_commission_payouts_paid_by_fkey"
            columns: ["paid_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultant_commission_payouts_paid_by_fkey"
            columns: ["paid_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultant_commission_payouts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      contact_company_roles: {
        Row: {
          company_id: string
          contact_id: string
          created_at: string
          ended_at: string | null
          id: string
          is_primary: boolean
          role_title: string
          started_at: string | null
        }
        Insert: {
          company_id: string
          contact_id: string
          created_at?: string
          ended_at?: string | null
          id?: string
          is_primary?: boolean
          role_title: string
          started_at?: string | null
        }
        Update: {
          company_id?: string
          contact_id?: string
          created_at?: string
          ended_at?: string | null
          id?: string
          is_primary?: boolean
          role_title?: string
          started_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_company_roles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_company_roles_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          }
        ]
      }
      contacts: {
        Row: {
          created_at: string
          designation: string | null
          email: string | null
          first_name: string | null
          id: string
          last_name: string | null
          lifecycle_stage: string | null
          name: string
          notes: string | null
          owner_id: string | null
          phone: string | null
          secondary_phone: string | null
          source: string | null
          updated_at: string
          zoho_contact_id: string | null
        }
        Insert: {
          created_at?: string
          designation?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          lifecycle_stage?: string | null
          name: string
          notes?: string | null
          owner_id?: string | null
          phone?: string | null
          secondary_phone?: string | null
          source?: string | null
          updated_at?: string
          zoho_contact_id?: string | null
        }
        Update: {
          created_at?: string
          designation?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          lifecycle_stage?: string | null
          name?: string
          notes?: string | null
          owner_id?: string | null
          phone?: string | null
          secondary_phone?: string | null
          source?: string | null
          updated_at?: string
          zoho_contact_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contacts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      customer_checkins: {
        Row: {
          actual_generation_kwh: number | null
          ai_narrative: string | null
          ai_narrative_generated_at: string | null
          checkin_date: string
          checkin_quarter: string
          checkin_type: string
          conducted_by: string | null
          created_at: string
          customer_profile_id: string | null
          expected_generation_kwh: number | null
          feedback_notes: string | null
          generation_drop_flagged: boolean
          id: string
          nps_score: number | null
          performance_ratio_pct: number | null
          project_id: string
          referral_asked: boolean
          referral_given: boolean
          satisfaction_score: number | null
          updated_at: string
        }
        Insert: {
          actual_generation_kwh?: number | null
          ai_narrative?: string | null
          ai_narrative_generated_at?: string | null
          checkin_date: string
          checkin_quarter: string
          checkin_type: string
          conducted_by?: string | null
          created_at?: string
          customer_profile_id?: string | null
          expected_generation_kwh?: number | null
          feedback_notes?: string | null
          generation_drop_flagged?: boolean
          id?: string
          nps_score?: number | null
          performance_ratio_pct?: number | null
          project_id: string
          referral_asked?: boolean
          referral_given?: boolean
          satisfaction_score?: number | null
          updated_at?: string
        }
        Update: {
          actual_generation_kwh?: number | null
          ai_narrative?: string | null
          ai_narrative_generated_at?: string | null
          checkin_date?: string
          checkin_quarter?: string
          checkin_type?: string
          conducted_by?: string | null
          created_at?: string
          customer_profile_id?: string | null
          expected_generation_kwh?: number | null
          feedback_notes?: string | null
          generation_drop_flagged?: boolean
          id?: string
          nps_score?: number | null
          performance_ratio_pct?: number | null
          project_id?: string
          referral_asked?: boolean
          referral_given?: boolean
          satisfaction_score?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_checkins_conducted_by_fkey"
            columns: ["conducted_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_checkins_conducted_by_fkey"
            columns: ["conducted_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_checkins_customer_profile_id_fkey"
            columns: ["customer_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_checkins_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      customer_message_log: {
        Row: {
          created_at: string
          delivered_at: string | null
          failed_reason: string | null
          id: string
          lead_id: string | null
          meta_wamid: string | null
          project_id: string | null
          read_at: string | null
          recipient_phone: string
          sent_at: string | null
          status: string
          template_name: string
          template_vars: Json | null
        }
        Insert: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone: string
          sent_at?: string | null
          status?: string
          template_name: string
          template_vars?: Json | null
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone?: string
          sent_at?: string | null
          status?: string
          template_name?: string
          template_vars?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_message_log_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_message_log_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      customer_message_log_default: {
        Row: {
          created_at: string
          delivered_at: string | null
          failed_reason: string | null
          id: string
          lead_id: string | null
          meta_wamid: string | null
          project_id: string | null
          read_at: string | null
          recipient_phone: string
          sent_at: string | null
          status: string
          template_name: string
          template_vars: Json | null
        }
        Insert: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone: string
          sent_at?: string | null
          status?: string
          template_name: string
          template_vars?: Json | null
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone?: string
          sent_at?: string | null
          status?: string
          template_name?: string
          template_vars?: Json | null
        }
        Relationships: []
      }
      customer_message_log_unpartitioned_backup: {
        Row: {
          created_at: string | null
          delivered_at: string | null
          failed_reason: string | null
          id: string
          lead_id: string | null
          meta_wamid: string | null
          project_id: string | null
          read_at: string | null
          recipient_phone: string
          sent_at: string | null
          status: string
          template_name: string
          template_vars: Json | null
        }
        Insert: {
          created_at?: string | null
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone: string
          sent_at?: string | null
          status?: string
          template_name: string
          template_vars?: Json | null
        }
        Update: {
          created_at?: string | null
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone?: string
          sent_at?: string | null
          status?: string
          template_name?: string
          template_vars?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_message_log_backup_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_message_log_backup_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      customer_message_log_y2026m06: {
        Row: {
          created_at: string
          delivered_at: string | null
          failed_reason: string | null
          id: string
          lead_id: string | null
          meta_wamid: string | null
          project_id: string | null
          read_at: string | null
          recipient_phone: string
          sent_at: string | null
          status: string
          template_name: string
          template_vars: Json | null
        }
        Insert: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone: string
          sent_at?: string | null
          status?: string
          template_name: string
          template_vars?: Json | null
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone?: string
          sent_at?: string | null
          status?: string
          template_name?: string
          template_vars?: Json | null
        }
        Relationships: []
      }
      customer_message_log_y2026m07: {
        Row: {
          created_at: string
          delivered_at: string | null
          failed_reason: string | null
          id: string
          lead_id: string | null
          meta_wamid: string | null
          project_id: string | null
          read_at: string | null
          recipient_phone: string
          sent_at: string | null
          status: string
          template_name: string
          template_vars: Json | null
        }
        Insert: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone: string
          sent_at?: string | null
          status?: string
          template_name: string
          template_vars?: Json | null
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone?: string
          sent_at?: string | null
          status?: string
          template_name?: string
          template_vars?: Json | null
        }
        Relationships: []
      }
      customer_message_log_y2026m08: {
        Row: {
          created_at: string
          delivered_at: string | null
          failed_reason: string | null
          id: string
          lead_id: string | null
          meta_wamid: string | null
          project_id: string | null
          read_at: string | null
          recipient_phone: string
          sent_at: string | null
          status: string
          template_name: string
          template_vars: Json | null
        }
        Insert: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone: string
          sent_at?: string | null
          status?: string
          template_name: string
          template_vars?: Json | null
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone?: string
          sent_at?: string | null
          status?: string
          template_name?: string
          template_vars?: Json | null
        }
        Relationships: []
      }
      customer_message_log_y2026m09: {
        Row: {
          created_at: string
          delivered_at: string | null
          failed_reason: string | null
          id: string
          lead_id: string | null
          meta_wamid: string | null
          project_id: string | null
          read_at: string | null
          recipient_phone: string
          sent_at: string | null
          status: string
          template_name: string
          template_vars: Json | null
        }
        Insert: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone: string
          sent_at?: string | null
          status?: string
          template_name: string
          template_vars?: Json | null
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          failed_reason?: string | null
          id?: string
          lead_id?: string | null
          meta_wamid?: string | null
          project_id?: string | null
          read_at?: string | null
          recipient_phone?: string
          sent_at?: string | null
          status?: string
          template_name?: string
          template_vars?: Json | null
        }
        Relationships: []
      }
      customer_outreach_queue: {
        Row: {
          ai_message: string | null
          ai_personalisation: Json | null
          ai_personalisation_model: string | null
          ai_personalisation_tokens: number | null
          ai_personalised_at: string | null
          checkin_due: string
          created_at: string
          customer_response: string | null
          days_since_commissioning: number
          id: string
          message_generated_at: string | null
          project_id: string
          response_received_at: string | null
          status: string
          updated_at: string
          whatsapp_sent_at: string | null
        }
        Insert: {
          ai_message?: string | null
          ai_personalisation?: Json | null
          ai_personalisation_model?: string | null
          ai_personalisation_tokens?: number | null
          ai_personalised_at?: string | null
          checkin_due: string
          created_at?: string
          customer_response?: string | null
          days_since_commissioning: number
          id?: string
          message_generated_at?: string | null
          project_id: string
          response_received_at?: string | null
          status?: string
          updated_at?: string
          whatsapp_sent_at?: string | null
        }
        Update: {
          ai_message?: string | null
          ai_personalisation?: Json | null
          ai_personalisation_model?: string | null
          ai_personalisation_tokens?: number | null
          ai_personalised_at?: string | null
          checkin_due?: string
          created_at?: string
          customer_response?: string | null
          days_since_commissioning?: number
          id?: string
          message_generated_at?: string | null
          project_id?: string
          response_received_at?: string | null
          status?: string
          updated_at?: string
          whatsapp_sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_outreach_queue_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      customer_payments: {
        Row: {
          amount: number
          attribution_status: string
          bank_name: string | null
          cheque_date: string | null
          created_at: string
          erp_recorded: boolean
          excluded_from_cash: boolean
          id: string
          invoice_id: string | null
          is_advance: boolean
          notes: string | null
          payment_date: string
          payment_method: string
          payment_reference: string | null
          project_id: string | null
          receipt_number: string
          receipt_pdf_path: string | null
          recorded_by: string
          source: string
          zoho_customer_id: string | null
          zoho_customer_name: string | null
          zoho_customer_payment_id: string | null
        }
        Insert: {
          amount: number
          attribution_status?: string
          bank_name?: string | null
          cheque_date?: string | null
          created_at?: string
          erp_recorded?: boolean
          excluded_from_cash?: boolean
          id?: string
          invoice_id?: string | null
          is_advance?: boolean
          notes?: string | null
          payment_date: string
          payment_method: string
          payment_reference?: string | null
          project_id?: string | null
          receipt_number: string
          receipt_pdf_path?: string | null
          recorded_by: string
          source?: string
          zoho_customer_id?: string | null
          zoho_customer_name?: string | null
          zoho_customer_payment_id?: string | null
        }
        Update: {
          amount?: number
          attribution_status?: string
          bank_name?: string | null
          cheque_date?: string | null
          created_at?: string
          erp_recorded?: boolean
          excluded_from_cash?: boolean
          id?: string
          invoice_id?: string | null
          is_advance?: boolean
          notes?: string | null
          payment_date?: string
          payment_method?: string
          payment_reference?: string | null
          project_id?: string | null
          receipt_number?: string
          receipt_pdf_path?: string | null
          recorded_by?: string
          source?: string
          zoho_customer_id?: string | null
          zoho_customer_name?: string | null
          zoho_customer_payment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_payments_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_payments_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      customer_quarterly_reports: {
        Row: {
          actual_kwh: number | null
          ai_narrative: string | null
          ai_narrative_generated_at: string | null
          co2_avoided_kg: number | null
          created_at: string
          customer_profile_id: string | null
          expected_kwh: number | null
          generated_by: string | null
          id: string
          pdf_storage_path: string | null
          performance_ratio_pct: number | null
          period_end: string
          period_start: string
          plant_id: string
          project_id: string
          report_quarter: string
          report_year: number
          savings_amount: number | null
          sent_at: string | null
          sent_to_customer: boolean
          sent_via: string | null
        }
        Insert: {
          actual_kwh?: number | null
          ai_narrative?: string | null
          ai_narrative_generated_at?: string | null
          co2_avoided_kg?: number | null
          created_at?: string
          customer_profile_id?: string | null
          expected_kwh?: number | null
          generated_by?: string | null
          id?: string
          pdf_storage_path?: string | null
          performance_ratio_pct?: number | null
          period_end: string
          period_start: string
          plant_id: string
          project_id: string
          report_quarter: string
          report_year: number
          savings_amount?: number | null
          sent_at?: string | null
          sent_to_customer?: boolean
          sent_via?: string | null
        }
        Update: {
          actual_kwh?: number | null
          ai_narrative?: string | null
          ai_narrative_generated_at?: string | null
          co2_avoided_kg?: number | null
          created_at?: string
          customer_profile_id?: string | null
          expected_kwh?: number | null
          generated_by?: string | null
          id?: string
          pdf_storage_path?: string | null
          performance_ratio_pct?: number | null
          period_end?: string
          period_start?: string
          plant_id?: string
          project_id?: string
          report_quarter?: string
          report_year?: number
          savings_amount?: number | null
          sent_at?: string | null
          sent_to_customer?: boolean
          sent_via?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_quarterly_reports_customer_profile_id_fkey"
            columns: ["customer_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_quarterly_reports_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_quarterly_reports_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_quarterly_reports_plant_id_fkey"
            columns: ["plant_id"]
            isOneToOne: false
            referencedRelation: "plants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_quarterly_reports_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      daily_question_delivery_log: {
        Row: {
          created_at: string
          delivered_at: string
          delivery_method: string
          delivery_status: string
          employee_answer: string | null
          employee_id: string
          id: string
          is_correct: boolean | null
          progress_id: string
          question_id: string
          responded_at: string | null
          response_time_seconds: number | null
        }
        Insert: {
          created_at?: string
          delivered_at?: string
          delivery_method?: string
          delivery_status?: string
          employee_answer?: string | null
          employee_id: string
          id?: string
          is_correct?: boolean | null
          progress_id: string
          question_id: string
          responded_at?: string | null
          response_time_seconds?: number | null
        }
        Update: {
          created_at?: string
          delivered_at?: string
          delivery_method?: string
          delivery_status?: string
          employee_answer?: string | null
          employee_id?: string
          id?: string
          is_correct?: boolean | null
          progress_id?: string
          question_id?: string
          responded_at?: string | null
          response_time_seconds?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_question_delivery_log_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_question_delivery_log_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_question_delivery_log_progress_id_fkey"
            columns: ["progress_id"]
            isOneToOne: false
            referencedRelation: "employee_question_progress"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_question_delivery_log_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "training_questions"
            referencedColumns: ["id"]
          }
        ]
      }
      daily_site_reports: {
        Row: {
          ai_narrative: string | null
          ai_narrative_generated_at: string | null
          created_at: string
          created_on_device_at: string
          electrical_progress: string | null
          has_correction: boolean
          id: string
          is_locked: boolean
          issue_summary: string | null
          issues_reported: boolean
          locked_at: string | null
          materials_received: boolean
          materials_summary: string | null
          milestone_id: string | null
          other_visitors: string | null
          panels_installed_cumulative: number
          panels_installed_today: number
          pm_visited: boolean
          project_id: string
          report_date: string
          structure_progress: string | null
          submitted_by: string
          supervisors_count: number
          sync_status: string
          updated_at: string
          weather: string
          weather_delay: boolean
          weather_delay_hours: number | null
          work_description: string
          workers_count: number
        }
        Insert: {
          ai_narrative?: string | null
          ai_narrative_generated_at?: string | null
          created_at?: string
          created_on_device_at?: string
          electrical_progress?: string | null
          has_correction?: boolean
          id?: string
          is_locked?: boolean
          issue_summary?: string | null
          issues_reported?: boolean
          locked_at?: string | null
          materials_received?: boolean
          materials_summary?: string | null
          milestone_id?: string | null
          other_visitors?: string | null
          panels_installed_cumulative?: number
          panels_installed_today?: number
          pm_visited?: boolean
          project_id: string
          report_date: string
          structure_progress?: string | null
          submitted_by: string
          supervisors_count?: number
          sync_status?: string
          updated_at?: string
          weather?: string
          weather_delay?: boolean
          weather_delay_hours?: number | null
          work_description: string
          workers_count?: number
        }
        Update: {
          ai_narrative?: string | null
          ai_narrative_generated_at?: string | null
          created_at?: string
          created_on_device_at?: string
          electrical_progress?: string | null
          has_correction?: boolean
          id?: string
          is_locked?: boolean
          issue_summary?: string | null
          issues_reported?: boolean
          locked_at?: string | null
          materials_received?: boolean
          materials_summary?: string | null
          milestone_id?: string | null
          other_visitors?: string | null
          panels_installed_cumulative?: number
          panels_installed_today?: number
          pm_visited?: boolean
          project_id?: string
          report_date?: string
          structure_progress?: string | null
          submitted_by?: string
          supervisors_count?: number
          sync_status?: string
          updated_at?: string
          weather?: string
          weather_delay?: boolean
          weather_delay_hours?: number | null
          work_description?: string
          workers_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_site_reports_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "project_milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_site_reports_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_site_reports_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_site_reports_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      data_flags: {
        Row: {
          created_at: string
          entity_id: string
          entity_type: string
          field_name: string | null
          flag_type: string
          flagged_at: string
          flagged_by: string
          id: string
          notes: string | null
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
        }
        Insert: {
          created_at?: string
          entity_id: string
          entity_type: string
          field_name?: string | null
          flag_type: string
          flagged_at?: string
          flagged_by: string
          id?: string
          notes?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
        }
        Update: {
          created_at?: string
          entity_id?: string
          entity_type?: string
          field_name?: string | null
          flag_type?: string
          flagged_at?: string
          flagged_by?: string
          id?: string
          notes?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
        }
        Relationships: []
      }
      dc_certificates: {
        Row: {
          certificate_type: string
          created_at: string | null
          id: string
          ip_address: string | null
          notes: string | null
          otp_verified: boolean
          pdf_path: string | null
          project_id: string
          signed_at: string | null
          signed_by_customer_name: string | null
          signed_by_customer_phone: string | null
          signed_by_employee: string | null
        }
        Insert: {
          certificate_type: string
          created_at?: string | null
          id?: string
          ip_address?: string | null
          notes?: string | null
          otp_verified?: boolean
          pdf_path?: string | null
          project_id: string
          signed_at?: string | null
          signed_by_customer_name?: string | null
          signed_by_customer_phone?: string | null
          signed_by_employee?: string | null
        }
        Update: {
          certificate_type?: string
          created_at?: string | null
          id?: string
          ip_address?: string | null
          notes?: string | null
          otp_verified?: boolean
          pdf_path?: string | null
          project_id?: string
          signed_at?: string | null
          signed_by_customer_name?: string | null
          signed_by_customer_phone?: string | null
          signed_by_employee?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dc_certificates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dc_certificates_signed_by_employee_fkey"
            columns: ["signed_by_employee"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      dc_signatures: {
        Row: {
          created_at: string
          id: string
          signature_image_path: string | null
          signature_method: string
          signed_at: string
          signed_by_employee: string | null
          signer_designation: string | null
          signer_name: string
          vendor_dc_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          signature_image_path?: string | null
          signature_method: string
          signed_at?: string
          signed_by_employee?: string | null
          signer_designation?: string | null
          signer_name: string
          vendor_dc_id: string
        }
        Update: {
          created_at?: string
          id?: string
          signature_image_path?: string | null
          signature_method?: string
          signed_at?: string
          signed_by_employee?: string | null
          signer_designation?: string | null
          signer_name?: string
          vendor_dc_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dc_signatures_signed_by_employee_fkey"
            columns: ["signed_by_employee"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dc_signatures_signed_by_employee_fkey"
            columns: ["signed_by_employee"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dc_signatures_vendor_dc_id_fkey"
            columns: ["vendor_dc_id"]
            isOneToOne: false
            referencedRelation: "vendor_delivery_challans"
            referencedColumns: ["id"]
          }
        ]
      }
      delivery_challan_items: {
        Row: {
          boq_item_id: string
          challan_id: string
          created_at: string
          hsn_code: string | null
          id: string
          item_category: string | null
          item_description: string
          quantity: number
          unit: string
        }
        Insert: {
          boq_item_id: string
          challan_id: string
          created_at?: string
          hsn_code?: string | null
          id?: string
          item_category?: string | null
          item_description: string
          quantity: number
          unit?: string
        }
        Update: {
          boq_item_id?: string
          challan_id?: string
          created_at?: string
          hsn_code?: string | null
          id?: string
          item_category?: string | null
          item_description?: string
          quantity?: number
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_challan_items_boq_item_id_fkey"
            columns: ["boq_item_id"]
            isOneToOne: false
            referencedRelation: "project_boq_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_challan_items_challan_id_fkey"
            columns: ["challan_id"]
            isOneToOne: false
            referencedRelation: "delivery_challans"
            referencedColumns: ["id"]
          }
        ]
      }
      delivery_challans: {
        Row: {
          created_at: string
          dc_date: string
          dc_number: string
          delivered_at: string | null
          dispatch_from: string | null
          dispatch_to: string | null
          dispatched_at: string | null
          dispatched_by: string | null
          driver_name: string | null
          driver_phone: string | null
          id: string
          notes: string | null
          project_id: string
          received_by_name: string | null
          receiver_signature: string | null
          status: string
          transport_mode: string | null
          updated_at: string
          vehicle_number: string | null
        }
        Insert: {
          created_at?: string
          dc_date?: string
          dc_number?: string
          delivered_at?: string | null
          dispatch_from?: string | null
          dispatch_to?: string | null
          dispatched_at?: string | null
          dispatched_by?: string | null
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          notes?: string | null
          project_id: string
          received_by_name?: string | null
          receiver_signature?: string | null
          status?: string
          transport_mode?: string | null
          updated_at?: string
          vehicle_number?: string | null
        }
        Update: {
          created_at?: string
          dc_date?: string
          dc_number?: string
          delivered_at?: string | null
          dispatch_from?: string | null
          dispatch_to?: string | null
          dispatched_at?: string | null
          dispatched_by?: string | null
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          notes?: string | null
          project_id?: string
          received_by_name?: string | null
          receiver_signature?: string | null
          status?: string
          transport_mode?: string | null
          updated_at?: string
          vehicle_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "delivery_challans_dispatched_by_fkey"
            columns: ["dispatched_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_challans_dispatched_by_fkey"
            columns: ["dispatched_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_challans_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      documents: {
        Row: {
          ai_summary: string | null
          category: string
          created_at: string
          deleted_at: string | null
          embedding: string | null
          external_id: string | null
          external_url: string | null
          extracted_at: string | null
          extracted_text: string | null
          extraction_status: string | null
          id: string
          lead_id: string | null
          mime_type: string | null
          name: string
          parent_folder_id: string | null
          project_id: string | null
          proposal_id: string | null
          size_bytes: number | null
          storage_backend: string
          storage_path: string | null
          subcategory: string | null
          tags: string[]
          updated_at: string
          uploaded_at: string
          uploaded_by: string | null
        }
        Insert: {
          ai_summary?: string | null
          category: string
          created_at?: string
          deleted_at?: string | null
          embedding?: string | null
          external_id?: string | null
          external_url?: string | null
          extracted_at?: string | null
          extracted_text?: string | null
          extraction_status?: string | null
          id?: string
          lead_id?: string | null
          mime_type?: string | null
          name: string
          parent_folder_id?: string | null
          project_id?: string | null
          proposal_id?: string | null
          size_bytes?: number | null
          storage_backend: string
          storage_path?: string | null
          subcategory?: string | null
          tags?: string[]
          updated_at?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Update: {
          ai_summary?: string | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          embedding?: string | null
          external_id?: string | null
          external_url?: string | null
          extracted_at?: string | null
          extracted_text?: string | null
          extraction_status?: string | null
          id?: string
          lead_id?: string | null
          mime_type?: string | null
          name?: string
          parent_folder_id?: string | null
          project_id?: string | null
          proposal_id?: string | null
          size_bytes?: number | null
          storage_backend?: string
          storage_path?: string | null
          subcategory?: string | null
          tags?: string[]
          updated_at?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      drip_sequence_enrollments: {
        Row: {
          completed_at: string | null
          created_at: string
          current_step: number
          enrolled_at: string
          id: string
          lead_id: string | null
          next_step_due: string | null
          paused_reason: string | null
          project_id: string | null
          sequence_id: string
          status: string
          unsubscribed_at: string | null
          updated_at: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_step?: number
          enrolled_at?: string
          id?: string
          lead_id?: string | null
          next_step_due?: string | null
          paused_reason?: string | null
          project_id?: string | null
          sequence_id: string
          status?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_step?: number
          enrolled_at?: string
          id?: string
          lead_id?: string | null
          next_step_due?: string | null
          paused_reason?: string | null
          project_id?: string | null
          sequence_id?: string
          status?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "drip_sequence_enrollments_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drip_sequence_enrollments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drip_sequence_enrollments_sequence_id_fkey"
            columns: ["sequence_id"]
            isOneToOne: false
            referencedRelation: "drip_sequences"
            referencedColumns: ["id"]
          }
        ]
      }
      drip_sequence_steps: {
        Row: {
          channel: string
          created_at: string
          delay_days: number
          delivery_method_active: string
          id: string
          is_active: boolean
          message_template: string
          message_type: string
          sequence_id: string
          step_number: number
          updated_at: string
          variables_required: string[]
        }
        Insert: {
          channel?: string
          created_at?: string
          delay_days?: number
          delivery_method_active?: string
          id?: string
          is_active?: boolean
          message_template: string
          message_type: string
          sequence_id: string
          step_number: number
          updated_at?: string
          variables_required?: string[]
        }
        Update: {
          channel?: string
          created_at?: string
          delay_days?: number
          delivery_method_active?: string
          id?: string
          is_active?: boolean
          message_template?: string
          message_type?: string
          sequence_id?: string
          step_number?: number
          updated_at?: string
          variables_required?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "drip_sequence_steps_sequence_id_fkey"
            columns: ["sequence_id"]
            isOneToOne: false
            referencedRelation: "drip_sequences"
            referencedColumns: ["id"]
          }
        ]
      }
      drip_sequences: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          sequence_name: string
          target_segment: Database["public"]["Enums"]["customer_segment"] | null
          target_source: Database["public"]["Enums"]["lead_source"] | null
          total_steps: number
          trigger_event: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          sequence_name: string
          target_segment?:
            | Database["public"]["Enums"]["customer_segment"]
            | null
          target_source?: Database["public"]["Enums"]["lead_source"] | null
          total_steps?: number
          trigger_event: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          sequence_name?: string
          target_segment?:
            | Database["public"]["Enums"]["customer_segment"]
            | null
          target_source?: Database["public"]["Enums"]["lead_source"] | null
          total_steps?: number
          trigger_event?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "drip_sequences_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drip_sequences_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      employee_certifications: {
        Row: {
          blocks_deployment: boolean
          certificate_number: string | null
          certificate_storage_path: string | null
          certification_name: string
          created_at: string
          employee_id: string
          expiry_date: string | null
          id: string
          is_expired: boolean
          issued_date: string
          issuing_authority: string
          notes: string | null
          updated_at: string
        }
        Insert: {
          blocks_deployment?: boolean
          certificate_number?: string | null
          certificate_storage_path?: string | null
          certification_name: string
          created_at?: string
          employee_id: string
          expiry_date?: string | null
          id?: string
          is_expired?: boolean
          issued_date: string
          issuing_authority: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          blocks_deployment?: boolean
          certificate_number?: string | null
          certificate_storage_path?: string | null
          certification_name?: string
          created_at?: string
          employee_id?: string
          expiry_date?: string | null
          id?: string
          is_expired?: boolean
          issued_date?: string
          issuing_authority?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_certifications_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_certifications_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      employee_compensation: {
        Row: {
          basic_salary: number
          created_at: string
          ctc_annual: number
          ctc_monthly: number
          effective_from: string
          effective_until: string | null
          employee_id: string
          esic_employee: number
          esic_employer: number
          gross_monthly: number
          hra: number
          id: string
          is_current: boolean
          net_take_home: number
          other_allowances: number
          pf_employee: number
          pf_employer: number
          professional_tax: number
          set_by: string
          special_allowance: number
          travel_allowance: number
          variable_pay: number
        }
        Insert: {
          basic_salary: number
          created_at?: string
          ctc_annual: number
          ctc_monthly: number
          effective_from: string
          effective_until?: string | null
          employee_id: string
          esic_employee?: number
          esic_employer?: number
          gross_monthly: number
          hra?: number
          id?: string
          is_current?: boolean
          net_take_home: number
          other_allowances?: number
          pf_employee?: number
          pf_employer?: number
          professional_tax?: number
          set_by: string
          special_allowance?: number
          travel_allowance?: number
          variable_pay?: number
        }
        Update: {
          basic_salary?: number
          created_at?: string
          ctc_annual?: number
          ctc_monthly?: number
          effective_from?: string
          effective_until?: string | null
          employee_id?: string
          esic_employee?: number
          esic_employer?: number
          gross_monthly?: number
          hra?: number
          id?: string
          is_current?: boolean
          net_take_home?: number
          other_allowances?: number
          pf_employee?: number
          pf_employer?: number
          professional_tax?: number
          set_by?: string
          special_allowance?: number
          travel_allowance?: number
          variable_pay?: number
        }
        Relationships: [
          {
            foreignKeyName: "employee_compensation_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_compensation_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_compensation_set_by_fkey"
            columns: ["set_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_compensation_set_by_fkey"
            columns: ["set_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      employee_documents: {
        Row: {
          created_at: string
          document_name: string
          document_type: string
          employee_id: string
          file_size_bytes: number | null
          id: string
          issued_date: string | null
          notes: string | null
          storage_path: string
          uploaded_by: string
        }
        Insert: {
          created_at?: string
          document_name: string
          document_type: string
          employee_id: string
          file_size_bytes?: number | null
          id?: string
          issued_date?: string | null
          notes?: string | null
          storage_path: string
          uploaded_by: string
        }
        Update: {
          created_at?: string
          document_name?: string
          document_type?: string
          employee_id?: string
          file_size_bytes?: number | null
          id?: string
          issued_date?: string | null
          notes?: string | null
          storage_path?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_documents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_documents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      employee_exit_checklists: {
        Row: {
          access_revoked: boolean
          access_revoked_at: string | null
          assets_returned: boolean
          assets_returned_at: string | null
          created_at: string
          employee_id: string
          experience_letter_issued: boolean
          experience_letter_issued_at: string | null
          ff_amount: number | null
          ff_paid: boolean
          ff_paid_at: string | null
          final_payroll_processed: boolean
          final_payroll_processed_at: string | null
          id: string
          initiated_by: string
          knowledge_documented: boolean
          knowledge_documented_at: string | null
          last_working_day: string
          leave_balance_cleared: boolean
          leave_balance_cleared_at: string | null
          notes: string | null
          projects_handed_over: boolean
          projects_handed_over_at: string | null
          relieving_letter_issued: boolean
          relieving_letter_issued_at: string | null
          resignation_date: string | null
          updated_at: string
        }
        Insert: {
          access_revoked?: boolean
          access_revoked_at?: string | null
          assets_returned?: boolean
          assets_returned_at?: string | null
          created_at?: string
          employee_id: string
          experience_letter_issued?: boolean
          experience_letter_issued_at?: string | null
          ff_amount?: number | null
          ff_paid?: boolean
          ff_paid_at?: string | null
          final_payroll_processed?: boolean
          final_payroll_processed_at?: string | null
          id?: string
          initiated_by: string
          knowledge_documented?: boolean
          knowledge_documented_at?: string | null
          last_working_day: string
          leave_balance_cleared?: boolean
          leave_balance_cleared_at?: string | null
          notes?: string | null
          projects_handed_over?: boolean
          projects_handed_over_at?: string | null
          relieving_letter_issued?: boolean
          relieving_letter_issued_at?: string | null
          resignation_date?: string | null
          updated_at?: string
        }
        Update: {
          access_revoked?: boolean
          access_revoked_at?: string | null
          assets_returned?: boolean
          assets_returned_at?: string | null
          created_at?: string
          employee_id?: string
          experience_letter_issued?: boolean
          experience_letter_issued_at?: string | null
          ff_amount?: number | null
          ff_paid?: boolean
          ff_paid_at?: string | null
          final_payroll_processed?: boolean
          final_payroll_processed_at?: string | null
          id?: string
          initiated_by?: string
          knowledge_documented?: boolean
          knowledge_documented_at?: string | null
          last_working_day?: string
          leave_balance_cleared?: boolean
          leave_balance_cleared_at?: string | null
          notes?: string | null
          projects_handed_over?: boolean
          projects_handed_over_at?: string | null
          relieving_letter_issued?: boolean
          relieving_letter_issued_at?: string | null
          resignation_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_exit_checklists_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: true
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_exit_checklists_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: true
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_exit_checklists_initiated_by_fkey"
            columns: ["initiated_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_exit_checklists_initiated_by_fkey"
            columns: ["initiated_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      employee_insurance: {
        Row: {
          addition_confirmed_date: string | null
          addition_pending_days: number | null
          addition_requested_date: string | null
          coverage_end_date: string | null
          coverage_start_date: string
          created_at: string
          dependent_names: string[] | null
          dependents_covered: number
          employee_id: string
          id: string
          insurance_type: string
          insurer_name: string
          is_active: boolean
          policy_document_path: string | null
          policy_number: string | null
          premium_annual: number | null
          premium_paid_by: string | null
          sum_insured: number
          updated_at: string
        }
        Insert: {
          addition_confirmed_date?: string | null
          addition_pending_days?: number | null
          addition_requested_date?: string | null
          coverage_end_date?: string | null
          coverage_start_date: string
          created_at?: string
          dependent_names?: string[] | null
          dependents_covered?: number
          employee_id: string
          id?: string
          insurance_type: string
          insurer_name: string
          is_active?: boolean
          policy_document_path?: string | null
          policy_number?: string | null
          premium_annual?: number | null
          premium_paid_by?: string | null
          sum_insured: number
          updated_at?: string
        }
        Update: {
          addition_confirmed_date?: string | null
          addition_pending_days?: number | null
          addition_requested_date?: string | null
          coverage_end_date?: string | null
          coverage_start_date?: string
          created_at?: string
          dependent_names?: string[] | null
          dependents_covered?: number
          employee_id?: string
          id?: string
          insurance_type?: string
          insurer_name?: string
          is_active?: boolean
          policy_document_path?: string | null
          policy_number?: string | null
          premium_annual?: number | null
          premium_paid_by?: string | null
          sum_insured?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_insurance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_insurance_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      employee_lifecycle_events: {
        Row: {
          created_at: string
          employee_id: string
          event_date: string
          event_type: string
          id: string
          new_department: string | null
          new_role: string | null
          notes: string | null
          previous_department: string | null
          previous_role: string | null
          recorded_by: string
        }
        Insert: {
          created_at?: string
          employee_id: string
          event_date: string
          event_type: string
          id?: string
          new_department?: string | null
          new_role?: string | null
          notes?: string | null
          previous_department?: string | null
          previous_role?: string | null
          recorded_by: string
        }
        Update: {
          created_at?: string
          employee_id?: string
          event_date?: string
          event_type?: string
          id?: string
          new_department?: string | null
          new_role?: string | null
          notes?: string | null
          previous_department?: string | null
          previous_role?: string | null
          recorded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_lifecycle_events_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_lifecycle_events_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_lifecycle_events_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_lifecycle_events_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      employee_question_progress: {
        Row: {
          consecutive_correct: number
          created_at: string
          employee_id: string
          id: string
          is_mastered: boolean
          last_answer: string | null
          last_answer_correct: boolean | null
          last_answered_at: string | null
          last_delivered_date: string | null
          mastered_at: string | null
          next_delivery_date: string | null
          question_id: string
          total_attempts: number
          total_correct: number
          updated_at: string
        }
        Insert: {
          consecutive_correct?: number
          created_at?: string
          employee_id: string
          id?: string
          is_mastered?: boolean
          last_answer?: string | null
          last_answer_correct?: boolean | null
          last_answered_at?: string | null
          last_delivered_date?: string | null
          mastered_at?: string | null
          next_delivery_date?: string | null
          question_id: string
          total_attempts?: number
          total_correct?: number
          updated_at?: string
        }
        Update: {
          consecutive_correct?: number
          created_at?: string
          employee_id?: string
          id?: string
          is_mastered?: boolean
          last_answer?: string | null
          last_answer_correct?: boolean | null
          last_answered_at?: string | null
          last_delivered_date?: string | null
          mastered_at?: string | null
          next_delivery_date?: string | null
          question_id?: string
          total_attempts?: number
          total_correct?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_question_progress_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_question_progress_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_question_progress_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "training_questions"
            referencedColumns: ["id"]
          }
        ]
      }
      employee_skills: {
        Row: {
          created_at: string
          employee_id: string
          id: string
          notes: string | null
          proficiency_level: string
          skill_name: string
          updated_at: string
          verified: boolean
          verified_at: string | null
          verified_by: string | null
        }
        Insert: {
          created_at?: string
          employee_id: string
          id?: string
          notes?: string | null
          proficiency_level: string
          skill_name: string
          updated_at?: string
          verified?: boolean
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          created_at?: string
          employee_id?: string
          id?: string
          notes?: string | null
          proficiency_level?: string
          skill_name?: string
          updated_at?: string
          verified?: boolean
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_skills_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_skills_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_skills_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_skills_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      employees: {
        Row: {
          aadhar_number: string | null
          address_line1: string | null
          address_line2: string | null
          bank_account_number: string | null
          bank_ifsc: string | null
          bank_name: string | null
          blood_group: string | null
          city: string | null
          created_at: string
          date_of_birth: string | null
          date_of_joining: string
          department: string
          designation: string
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          employee_code: string
          employment_type: string
          esic_applicable: boolean
          esic_number: string | null
          exit_reason: string | null
          full_name: string
          gender: string | null
          id: string
          is_active: boolean
          last_working_day: string | null
          pan_number: string | null
          personal_email: string | null
          personal_phone: string
          pf_applicable: boolean
          pincode: string | null
          probation_end_date: string | null
          professional_tax_applicable: boolean
          profile_id: string
          reporting_to_id: string | null
          state: string | null
          uan_number: string | null
          updated_at: string
          voucher_prefix: string | null
          whatsapp_number: string | null
        }
        Insert: {
          aadhar_number?: string | null
          address_line1?: string | null
          address_line2?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          bank_name?: string | null
          blood_group?: string | null
          city?: string | null
          created_at?: string
          date_of_birth?: string | null
          date_of_joining: string
          department: string
          designation: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          employee_code: string
          employment_type?: string
          esic_applicable?: boolean
          esic_number?: string | null
          exit_reason?: string | null
          full_name: string
          gender?: string | null
          id?: string
          is_active?: boolean
          last_working_day?: string | null
          pan_number?: string | null
          personal_email?: string | null
          personal_phone: string
          pf_applicable?: boolean
          pincode?: string | null
          probation_end_date?: string | null
          professional_tax_applicable?: boolean
          profile_id: string
          reporting_to_id?: string | null
          state?: string | null
          uan_number?: string | null
          updated_at?: string
          voucher_prefix?: string | null
          whatsapp_number?: string | null
        }
        Update: {
          aadhar_number?: string | null
          address_line1?: string | null
          address_line2?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          bank_name?: string | null
          blood_group?: string | null
          city?: string | null
          created_at?: string
          date_of_birth?: string | null
          date_of_joining?: string
          department?: string
          designation?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          employee_code?: string
          employment_type?: string
          esic_applicable?: boolean
          esic_number?: string | null
          exit_reason?: string | null
          full_name?: string
          gender?: string | null
          id?: string
          is_active?: boolean
          last_working_day?: string | null
          pan_number?: string | null
          personal_email?: string | null
          personal_phone?: string
          pf_applicable?: boolean
          pincode?: string | null
          probation_end_date?: string | null
          professional_tax_applicable?: boolean
          profile_id?: string
          reporting_to_id?: string | null
          state?: string | null
          uan_number?: string | null
          updated_at?: string
          voucher_prefix?: string | null
          whatsapp_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employees_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_reporting_to_id_fkey"
            columns: ["reporting_to_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_reporting_to_id_fkey"
            columns: ["reporting_to_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      entity_contacts: {
        Row: {
          contact_id: string
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          is_primary: boolean
          role_label: string | null
        }
        Insert: {
          contact_id: string
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          is_primary?: boolean
          role_label?: string | null
        }
        Update: {
          contact_id?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          is_primary?: boolean
          role_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "entity_contacts_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          }
        ]
      }
      execution_milestones_master: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          is_payment_gate: boolean
          milestone_label: string
          milestone_name: string
          milestone_order: number
          weight: number
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          is_payment_gate?: boolean
          milestone_label: string
          milestone_name: string
          milestone_order: number
          weight?: number
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          is_payment_gate?: boolean
          milestone_label?: string
          milestone_name?: string
          milestone_order?: number
          weight?: number
        }
        Relationships: []
      }
      executive_briefing_log: {
        Row: {
          ai_model: string
          ai_narrative: string
          ai_tokens_in: number | null
          ai_tokens_out: number | null
          briefing_date: string
          created_at: string
          id: string
          kpi_snapshot: Json
          recipient_role: string
          sent_at: string | null
        }
        Insert: {
          ai_model: string
          ai_narrative: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          briefing_date: string
          created_at?: string
          id?: string
          kpi_snapshot: Json
          recipient_role: string
          sent_at?: string | null
        }
        Update: {
          ai_model?: string
          ai_narrative?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          briefing_date?: string
          created_at?: string
          id?: string
          kpi_snapshot?: Json
          recipient_role?: string
          sent_at?: string | null
        }
        Relationships: []
      }
      expense_categories: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          label: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          label: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      expense_documents: {
        Row: {
          expense_id: string
          file_name: string | null
          file_path: string
          file_size: number | null
          id: string
          mime_type: string | null
          uploaded_at: string
          uploaded_by: string | null
        }
        Insert: {
          expense_id: string
          file_name?: string | null
          file_path: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Update: {
          expense_id?: string
          file_name?: string | null
          file_path?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_documents_expense_id_fkey"
            columns: ["expense_id"]
            isOneToOne: false
            referencedRelation: "expenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      expenses: {
        Row: {
          amount: number
          approved_at: string | null
          approved_by: string | null
          category_id: string
          created_at: string
          description: string | null
          entered_by: string | null
          expense_date: string | null
          id: string
          project_id: string | null
          rejected_at: string | null
          rejected_by: string | null
          rejected_reason: string | null
          source: string
          status: string | null
          submitted_at: string | null
          submitted_by: string | null
          updated_at: string
          verified_at: string | null
          verified_by: string | null
          voucher_no: string | null
          voucher_number: string
          zoho_expense_id: string | null
        }
        Insert: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          category_id: string
          created_at?: string
          description?: string | null
          entered_by?: string | null
          expense_date?: string | null
          id?: string
          project_id?: string | null
          rejected_at?: string | null
          rejected_by?: string | null
          rejected_reason?: string | null
          source?: string
          status?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
          voucher_no?: string | null
          voucher_number: string
          zoho_expense_id?: string | null
        }
        Update: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          category_id?: string
          created_at?: string
          description?: string | null
          entered_by?: string | null
          expense_date?: string | null
          id?: string
          project_id?: string | null
          rejected_at?: string | null
          rejected_by?: string | null
          rejected_reason?: string | null
          source?: string
          status?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
          voucher_no?: string | null
          voucher_number?: string
          zoho_expense_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expenses_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_entered_by_fkey"
            columns: ["entered_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_entered_by_fkey"
            columns: ["entered_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_rejected_by_fkey"
            columns: ["rejected_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_rejected_by_fkey"
            columns: ["rejected_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      finance_reports: {
        Row: {
          created_at: string
          csv_storage_path: string | null
          generated_at: string
          generated_by: string | null
          id: string
          notes: string | null
          pdf_storage_path: string | null
          report_period_end: string
          report_period_start: string
          report_type: string
        }
        Insert: {
          created_at?: string
          csv_storage_path?: string | null
          generated_at?: string
          generated_by?: string | null
          id?: string
          notes?: string | null
          pdf_storage_path?: string | null
          report_period_end: string
          report_period_start: string
          report_type: string
        }
        Update: {
          created_at?: string
          csv_storage_path?: string | null
          generated_at?: string
          generated_by?: string | null
          id?: string
          notes?: string | null
          pdf_storage_path?: string | null
          report_period_end?: string
          report_period_start?: string
          report_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "finance_reports_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finance_reports_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      form_interaction_metrics: {
        Row: {
          abandon_at_step: string | null
          completed_at: string | null
          created_at: string
          device_type: string | null
          duration_seconds: number | null
          employee_id: string
          form_type: string
          id: string
          started_at: string
          sync_status: string
          was_abandoned: boolean
        }
        Insert: {
          abandon_at_step?: string | null
          completed_at?: string | null
          created_at?: string
          device_type?: string | null
          duration_seconds?: number | null
          employee_id: string
          form_type: string
          id?: string
          started_at: string
          sync_status?: string
          was_abandoned?: boolean
        }
        Update: {
          abandon_at_step?: string | null
          completed_at?: string | null
          created_at?: string
          device_type?: string | null
          duration_seconds?: number | null
          employee_id?: string
          form_type?: string
          id?: string
          started_at?: string
          sync_status?: string
          was_abandoned?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "form_interaction_metrics_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_interaction_metrics_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      generated_documents: {
        Row: {
          accessible_to_customer: boolean
          checksum_sha256: string | null
          created_at: string
          customer_id: string | null
          document_type: string
          employee_id: string | null
          file_name: string
          file_size_bytes: number | null
          generated_at: string
          generated_by: string | null
          id: string
          invoice_id: string | null
          is_confidential: boolean
          is_current: boolean
          mime_type: string | null
          om_contract_id: string | null
          om_ticket_id: string | null
          project_id: string | null
          proposal_id: string | null
          purchase_order_id: string | null
          referral_id: string | null
          requires_signature: boolean
          sent_at: string | null
          sent_by: string | null
          sent_to_email: string | null
          sent_to_whatsapp: string | null
          signature_method: string | null
          signed_at: string | null
          signed_by_name: string | null
          source: string
          status: string
          storage_path: string
          supersedes_id: string | null
          vendor_id: string | null
          version: number
        }
        Insert: {
          accessible_to_customer?: boolean
          checksum_sha256?: string | null
          created_at?: string
          customer_id?: string | null
          document_type: string
          employee_id?: string | null
          file_name: string
          file_size_bytes?: number | null
          generated_at?: string
          generated_by?: string | null
          id?: string
          invoice_id?: string | null
          is_confidential?: boolean
          is_current?: boolean
          mime_type?: string | null
          om_contract_id?: string | null
          om_ticket_id?: string | null
          project_id?: string | null
          proposal_id?: string | null
          purchase_order_id?: string | null
          referral_id?: string | null
          requires_signature?: boolean
          sent_at?: string | null
          sent_by?: string | null
          sent_to_email?: string | null
          sent_to_whatsapp?: string | null
          signature_method?: string | null
          signed_at?: string | null
          signed_by_name?: string | null
          source?: string
          status?: string
          storage_path: string
          supersedes_id?: string | null
          vendor_id?: string | null
          version?: number
        }
        Update: {
          accessible_to_customer?: boolean
          checksum_sha256?: string | null
          created_at?: string
          customer_id?: string | null
          document_type?: string
          employee_id?: string | null
          file_name?: string
          file_size_bytes?: number | null
          generated_at?: string
          generated_by?: string | null
          id?: string
          invoice_id?: string | null
          is_confidential?: boolean
          is_current?: boolean
          mime_type?: string | null
          om_contract_id?: string | null
          om_ticket_id?: string | null
          project_id?: string | null
          proposal_id?: string | null
          purchase_order_id?: string | null
          referral_id?: string | null
          requires_signature?: boolean
          sent_at?: string | null
          sent_by?: string | null
          sent_to_email?: string | null
          sent_to_whatsapp?: string | null
          signature_method?: string | null
          signed_at?: string | null
          signed_by_name?: string | null
          source?: string
          status?: string
          storage_path?: string
          supersedes_id?: string | null
          vendor_id?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "generated_documents_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_om_contract_id_fkey"
            columns: ["om_contract_id"]
            isOneToOne: false
            referencedRelation: "om_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_om_ticket_id_fkey"
            columns: ["om_ticket_id"]
            isOneToOne: false
            referencedRelation: "om_service_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "lead_referrals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_supersedes_id_fkey"
            columns: ["supersedes_id"]
            isOneToOne: false
            referencedRelation: "generated_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_documents_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      goods_receipt_notes: {
        Row: {
          accepted_quantity: number
          created_at: string
          grn_number: string
          id: string
          inspected_by: string
          inspection_date: string
          overall_status: string
          photos_storage_path: string[] | null
          project_id: string
          rejected_quantity: number
          rejection_reason: string | null
          updated_at: string
          vendor_dc_id: string
        }
        Insert: {
          accepted_quantity?: number
          created_at?: string
          grn_number: string
          id?: string
          inspected_by: string
          inspection_date?: string
          overall_status: string
          photos_storage_path?: string[] | null
          project_id: string
          rejected_quantity?: number
          rejection_reason?: string | null
          updated_at?: string
          vendor_dc_id: string
        }
        Update: {
          accepted_quantity?: number
          created_at?: string
          grn_number?: string
          id?: string
          inspected_by?: string
          inspection_date?: string
          overall_status?: string
          photos_storage_path?: string[] | null
          project_id?: string
          rejected_quantity?: number
          rejection_reason?: string | null
          updated_at?: string
          vendor_dc_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goods_receipt_notes_inspected_by_fkey"
            columns: ["inspected_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_notes_inspected_by_fkey"
            columns: ["inspected_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_notes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goods_receipt_notes_vendor_dc_id_fkey"
            columns: ["vendor_dc_id"]
            isOneToOne: false
            referencedRelation: "vendor_delivery_challans"
            referencedColumns: ["id"]
          }
        ]
      }
      grn_items: {
        Row: {
          created_at: string
          dc_item_id: string
          dc_quantity: number | null
          grn_id: string
          grn_quantity: number | null
          id: string
          match_notes: string | null
          match_status: string | null
          po_item_id: string | null
          po_quantity: number | null
          quantity_accepted: number
          quantity_received: number
          quantity_rejected: number
          serial_numbers_verified: string[] | null
        }
        Insert: {
          created_at?: string
          dc_item_id: string
          dc_quantity?: number | null
          grn_id: string
          grn_quantity?: number | null
          id?: string
          match_notes?: string | null
          match_status?: string | null
          po_item_id?: string | null
          po_quantity?: number | null
          quantity_accepted: number
          quantity_received: number
          quantity_rejected?: number
          serial_numbers_verified?: string[] | null
        }
        Update: {
          created_at?: string
          dc_item_id?: string
          dc_quantity?: number | null
          grn_id?: string
          grn_quantity?: number | null
          id?: string
          match_notes?: string | null
          match_status?: string | null
          po_item_id?: string | null
          po_quantity?: number | null
          quantity_accepted?: number
          quantity_received?: number
          quantity_rejected?: number
          serial_numbers_verified?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "grn_items_dc_item_id_fkey"
            columns: ["dc_item_id"]
            isOneToOne: false
            referencedRelation: "vendor_delivery_challan_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grn_items_grn_id_fkey"
            columns: ["grn_id"]
            isOneToOne: false
            referencedRelation: "goods_receipt_notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grn_items_po_item_id_fkey"
            columns: ["po_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_items"
            referencedColumns: ["id"]
          }
        ]
      }
      gsheet_apply_log: {
        Row: {
          action: string
          applied_at: string
          field: string | null
          id: string
          new_value: string | null
          old_value: string | null
          project_id: string | null
          run_id: string | null
          source_id: string
          tab: string | null
          target_id: string | null
          target_table: string | null
        }
        Insert: {
          action: string
          applied_at?: string
          field?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          project_id?: string | null
          run_id?: string | null
          source_id: string
          tab?: string | null
          target_id?: string | null
          target_table?: string | null
        }
        Update: {
          action?: string
          applied_at?: string
          field?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          project_id?: string | null
          run_id?: string | null
          source_id?: string
          tab?: string | null
          target_id?: string | null
          target_table?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gsheet_apply_log_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_apply_log_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sync_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_apply_log_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sources"
            referencedColumns: ["id"]
          }
        ]
      }
      gsheet_changes: {
        Row: {
          change_type: string
          detected_at: string
          field: string | null
          id: string
          new_value: string | null
          old_value: string | null
          project_id: string | null
          project_key: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          row_key: string
          run_id: string | null
          source_id: string
          tab: string
        }
        Insert: {
          change_type: string
          detected_at?: string
          field?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          project_id?: string | null
          project_key?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          row_key: string
          run_id?: string | null
          source_id: string
          tab: string
        }
        Update: {
          change_type?: string
          detected_at?: string
          field?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          project_id?: string | null
          project_key?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          row_key?: string
          run_id?: string | null
          source_id?: string
          tab?: string
        }
        Relationships: [
          {
            foreignKeyName: "gsheet_changes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_changes_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_changes_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_changes_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sync_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_changes_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sources"
            referencedColumns: ["id"]
          }
        ]
      }
      gsheet_people: {
        Row: {
          alias: string
          employee_id: string
        }
        Insert: {
          alias: string
          employee_id: string
        }
        Update: {
          alias?: string
          employee_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gsheet_people_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_people_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      gsheet_project_links: {
        Row: {
          link_method: string
          linked_at: string
          linked_by: string | null
          project_id: string | null
          project_key: string
          source_id: string
        }
        Insert: {
          link_method: string
          linked_at?: string
          linked_by?: string | null
          project_id?: string | null
          project_key: string
          source_id: string
        }
        Update: {
          link_method?: string
          linked_at?: string
          linked_by?: string | null
          project_id?: string | null
          project_key?: string
          source_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gsheet_project_links_linked_by_fkey"
            columns: ["linked_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_project_links_linked_by_fkey"
            columns: ["linked_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_project_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gsheet_project_links_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sources"
            referencedColumns: ["id"]
          }
        ]
      }
      gsheet_record_links: {
        Row: {
          created_at: string
          link_method: string
          removed_at: string | null
          row_key: string
          source_id: string
          tab: string
          target_id: string
          target_table: string
        }
        Insert: {
          created_at?: string
          link_method: string
          removed_at?: string | null
          row_key: string
          source_id: string
          tab: string
          target_id: string
          target_table: string
        }
        Update: {
          created_at?: string
          link_method?: string
          removed_at?: string | null
          row_key?: string
          source_id?: string
          tab?: string
          target_id?: string
          target_table?: string
        }
        Relationships: [
          {
            foreignKeyName: "gsheet_record_links_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sources"
            referencedColumns: ["id"]
          }
        ]
      }
      gsheet_rows: {
        Row: {
          data: Json
          first_seen_at: string
          last_changed_at: string
          last_seen_at: string
          project_key: string | null
          removed_at: string | null
          row_hash: string
          row_key: string
          sheet_row: number | null
          source_id: string
          tab: string
        }
        Insert: {
          data: Json
          first_seen_at?: string
          last_changed_at?: string
          last_seen_at?: string
          project_key?: string | null
          removed_at?: string | null
          row_hash: string
          row_key: string
          sheet_row?: number | null
          source_id: string
          tab: string
        }
        Update: {
          data?: Json
          first_seen_at?: string
          last_changed_at?: string
          last_seen_at?: string
          project_key?: string | null
          removed_at?: string | null
          row_hash?: string
          row_key?: string
          sheet_row?: number | null
          source_id?: string
          tab?: string
        }
        Relationships: [
          {
            foreignKeyName: "gsheet_rows_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sources"
            referencedColumns: ["id"]
          }
        ]
      }
      gsheet_sources: {
        Row: {
          apply_projects: boolean
          created_at: string
          enabled: boolean
          id: string
          last_error: string | null
          last_run_at: string | null
          last_status: string | null
          spreadsheet_id: string
          tabs: string[]
          title: string
        }
        Insert: {
          apply_projects?: boolean
          created_at?: string
          enabled?: boolean
          id: string
          last_error?: string | null
          last_run_at?: string | null
          last_status?: string | null
          spreadsheet_id: string
          tabs: string[]
          title: string
        }
        Update: {
          apply_projects?: boolean
          created_at?: string
          enabled?: boolean
          id?: string
          last_error?: string | null
          last_run_at?: string | null
          last_status?: string | null
          spreadsheet_id?: string
          tabs?: string[]
          title?: string
        }
        Relationships: []
      }
      gsheet_sync_runs: {
        Row: {
          error: string | null
          finished_at: string | null
          id: string
          inserts: number
          removes: number
          rows_seen: number
          source_id: string
          started_at: string
          status: string
          updates: number
        }
        Insert: {
          error?: string | null
          finished_at?: string | null
          id?: string
          inserts?: number
          removes?: number
          rows_seen?: number
          source_id: string
          started_at?: string
          status?: string
          updates?: number
        }
        Update: {
          error?: string | null
          finished_at?: string | null
          id?: string
          inserts?: number
          removes?: number
          rows_seen?: number
          source_id?: string
          started_at?: string
          status?: string
          updates?: number
        }
        Relationships: [
          {
            foreignKeyName: "gsheet_sync_runs_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sources"
            referencedColumns: ["id"]
          }
        ]
      }
      hr_letters: {
        Row: {
          created_at: string
          ctc_annual: number | null
          department: string | null
          designation: string | null
          effective_date: string | null
          employee_id: string
          generated_by: string
          handed_over: boolean
          handed_over_at: string | null
          id: string
          letter_date: string
          letter_type: string
          notes: string | null
          pdf_storage_path: string
        }
        Insert: {
          created_at?: string
          ctc_annual?: number | null
          department?: string | null
          designation?: string | null
          effective_date?: string | null
          employee_id: string
          generated_by: string
          handed_over?: boolean
          handed_over_at?: string | null
          id?: string
          letter_date?: string
          letter_type: string
          notes?: string | null
          pdf_storage_path: string
        }
        Update: {
          created_at?: string
          ctc_annual?: number | null
          department?: string | null
          designation?: string | null
          effective_date?: string | null
          employee_id?: string
          generated_by?: string
          handed_over?: boolean
          handed_over_at?: string | null
          id?: string
          letter_date?: string
          letter_type?: string
          notes?: string | null
          pdf_storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_letters_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_letters_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_letters_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_letters_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      inventory_cut_records: {
        Row: {
          created_at: string | null
          cut_by: string | null
          cut_date: string
          id: string
          length_meters: number
          material_type: string
          notes: string | null
          project_id: string
          project_stage: string | null
          quantity_rolls: number | null
          specification: string
        }
        Insert: {
          created_at?: string | null
          cut_by?: string | null
          cut_date?: string
          id?: string
          length_meters: number
          material_type: string
          notes?: string | null
          project_id: string
          project_stage?: string | null
          quantity_rolls?: number | null
          specification: string
        }
        Update: {
          created_at?: string | null
          cut_by?: string | null
          cut_date?: string
          id?: string
          length_meters?: number
          material_type?: string
          notes?: string | null
          project_id?: string
          project_stage?: string | null
          quantity_rolls?: number | null
          specification?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_cut_records_cut_by_fkey"
            columns: ["cut_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_cut_records_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      inverter_monitoring_credentials: {
        Row: {
          brand: string
          config: Json
          created_at: string
          created_by: string | null
          id: string
          label: string
          vault_secret_ref: string
        }
        Insert: {
          brand: string
          config?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          label: string
          vault_secret_ref: string
        }
        Update: {
          brand?: string
          config?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          vault_secret_ref?: string
        }
        Relationships: [
          {
            foreignKeyName: "inverter_monitoring_credentials_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      inverter_oauth_states: {
        Row: {
          brand: string
          consumed_at: string | null
          created_at: string
          created_by: string | null
          credentials_id: string
          state_token: string
        }
        Insert: {
          brand: string
          consumed_at?: string | null
          created_at?: string
          created_by?: string | null
          credentials_id: string
          state_token: string
        }
        Update: {
          brand?: string
          consumed_at?: string | null
          created_at?: string
          created_by?: string | null
          credentials_id?: string
          state_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "inverter_oauth_states_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inverter_oauth_states_credentials_id_fkey"
            columns: ["credentials_id"]
            isOneToOne: false
            referencedRelation: "inverter_monitoring_credentials"
            referencedColumns: ["id"]
          }
        ]
      }
      inverter_poll_failures: {
        Row: {
          attempted_at: string
          error_message: string
          http_status: number | null
          id: string
          inverter_id: string
          payload_excerpt: string | null
        }
        Insert: {
          attempted_at?: string
          error_message: string
          http_status?: number | null
          id?: string
          inverter_id: string
          payload_excerpt?: string | null
        }
        Update: {
          attempted_at?: string
          error_message?: string
          http_status?: number | null
          id?: string
          inverter_id?: string
          payload_excerpt?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inverter_poll_failures_inverter_id_fkey"
            columns: ["inverter_id"]
            isOneToOne: false
            referencedRelation: "inverters"
            referencedColumns: ["id"]
          }
        ]
      }
      inverter_readings: {
        Row: {
          ac_current_a: number | null
          ac_frequency_hz: number | null
          ac_power_kw: number | null
          ac_voltage_v: number | null
          dc_power_kw: number | null
          energy_today_kwh: number | null
          energy_total_kwh: number | null
          error_code: string | null
          inverter_id: string
          raw_payload: Json | null
          recorded_at: string
          status: string | null
          temperature_c: number | null
        }
        Insert: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id: string
          raw_payload?: Json | null
          recorded_at: string
          status?: string | null
          temperature_c?: number | null
        }
        Update: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id?: string
          raw_payload?: Json | null
          recorded_at?: string
          status?: string | null
          temperature_c?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "inverter_readings_inverter_id_fkey"
            columns: ["inverter_id"]
            isOneToOne: false
            referencedRelation: "inverters"
            referencedColumns: ["id"]
          }
        ]
      }
      inverter_readings_2026_08: {
        Row: {
          ac_current_a: number | null
          ac_frequency_hz: number | null
          ac_power_kw: number | null
          ac_voltage_v: number | null
          dc_power_kw: number | null
          energy_today_kwh: number | null
          energy_total_kwh: number | null
          error_code: string | null
          inverter_id: string
          raw_payload: Json | null
          recorded_at: string
          status: string | null
          temperature_c: number | null
        }
        Insert: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id: string
          raw_payload?: Json | null
          recorded_at: string
          status?: string | null
          temperature_c?: number | null
        }
        Update: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id?: string
          raw_payload?: Json | null
          recorded_at?: string
          status?: string | null
          temperature_c?: number | null
        }
        Relationships: []
      }
      inverter_readings_2026_09: {
        Row: {
          ac_current_a: number | null
          ac_frequency_hz: number | null
          ac_power_kw: number | null
          ac_voltage_v: number | null
          dc_power_kw: number | null
          energy_today_kwh: number | null
          energy_total_kwh: number | null
          error_code: string | null
          inverter_id: string
          raw_payload: Json | null
          recorded_at: string
          status: string | null
          temperature_c: number | null
        }
        Insert: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id: string
          raw_payload?: Json | null
          recorded_at: string
          status?: string | null
          temperature_c?: number | null
        }
        Update: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id?: string
          raw_payload?: Json | null
          recorded_at?: string
          status?: string | null
          temperature_c?: number | null
        }
        Relationships: []
      }
      inverter_readings_2026_10: {
        Row: {
          ac_current_a: number | null
          ac_frequency_hz: number | null
          ac_power_kw: number | null
          ac_voltage_v: number | null
          dc_power_kw: number | null
          energy_today_kwh: number | null
          energy_total_kwh: number | null
          error_code: string | null
          inverter_id: string
          raw_payload: Json | null
          recorded_at: string
          status: string | null
          temperature_c: number | null
        }
        Insert: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id: string
          raw_payload?: Json | null
          recorded_at: string
          status?: string | null
          temperature_c?: number | null
        }
        Update: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id?: string
          raw_payload?: Json | null
          recorded_at?: string
          status?: string | null
          temperature_c?: number | null
        }
        Relationships: []
      }
      inverter_readings_2026_11: {
        Row: {
          ac_current_a: number | null
          ac_frequency_hz: number | null
          ac_power_kw: number | null
          ac_voltage_v: number | null
          dc_power_kw: number | null
          energy_today_kwh: number | null
          energy_total_kwh: number | null
          error_code: string | null
          inverter_id: string
          raw_payload: Json | null
          recorded_at: string
          status: string | null
          temperature_c: number | null
        }
        Insert: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id: string
          raw_payload?: Json | null
          recorded_at: string
          status?: string | null
          temperature_c?: number | null
        }
        Update: {
          ac_current_a?: number | null
          ac_frequency_hz?: number | null
          ac_power_kw?: number | null
          ac_voltage_v?: number | null
          dc_power_kw?: number | null
          energy_today_kwh?: number | null
          energy_total_kwh?: number | null
          error_code?: string | null
          inverter_id?: string
          raw_payload?: Json | null
          recorded_at?: string
          status?: string | null
          temperature_c?: number | null
        }
        Relationships: []
      }
      inverter_readings_daily: {
        Row: {
          day: string
          energy_generated_kwh: number | null
          expected_kwh: number | null
          fault_minutes: number
          inverter_id: string
          offline_minutes: number
          peak_ac_power_kw: number | null
          performance_ratio: number | null
          sample_count: number
        }
        Insert: {
          day: string
          energy_generated_kwh?: number | null
          expected_kwh?: number | null
          fault_minutes?: number
          inverter_id: string
          offline_minutes?: number
          peak_ac_power_kw?: number | null
          performance_ratio?: number | null
          sample_count?: number
        }
        Update: {
          day?: string
          energy_generated_kwh?: number | null
          expected_kwh?: number | null
          fault_minutes?: number
          inverter_id?: string
          offline_minutes?: number
          peak_ac_power_kw?: number | null
          performance_ratio?: number | null
          sample_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "inverter_readings_daily_inverter_id_fkey"
            columns: ["inverter_id"]
            isOneToOne: false
            referencedRelation: "inverters"
            referencedColumns: ["id"]
          }
        ]
      }
      inverter_readings_hourly: {
        Row: {
          avg_ac_power_kw: number | null
          avg_temperature_c: number | null
          bucket_start: string
          energy_generated_kwh: number | null
          inverter_id: string
          peak_ac_power_kw: number | null
          sample_count: number
        }
        Insert: {
          avg_ac_power_kw?: number | null
          avg_temperature_c?: number | null
          bucket_start: string
          energy_generated_kwh?: number | null
          inverter_id: string
          peak_ac_power_kw?: number | null
          sample_count: number
        }
        Update: {
          avg_ac_power_kw?: number | null
          avg_temperature_c?: number | null
          bucket_start?: string
          energy_generated_kwh?: number | null
          inverter_id?: string
          peak_ac_power_kw?: number | null
          sample_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "inverter_readings_hourly_inverter_id_fkey"
            columns: ["inverter_id"]
            isOneToOne: false
            referencedRelation: "inverters"
            referencedColumns: ["id"]
          }
        ]
      }
      inverter_string_readings: {
        Row: {
          current_a: number | null
          inverter_id: string
          power_kw: number | null
          recorded_at: string
          string_number: number
          voltage_v: number | null
        }
        Insert: {
          current_a?: number | null
          inverter_id: string
          power_kw?: number | null
          recorded_at: string
          string_number: number
          voltage_v?: number | null
        }
        Update: {
          current_a?: number | null
          inverter_id?: string
          power_kw?: number | null
          recorded_at?: string
          string_number?: number
          voltage_v?: number | null
        }
        Relationships: []
      }
      inverter_string_readings_2026_08: {
        Row: {
          current_a: number | null
          inverter_id: string
          power_kw: number | null
          recorded_at: string
          string_number: number
          voltage_v: number | null
        }
        Insert: {
          current_a?: number | null
          inverter_id: string
          power_kw?: number | null
          recorded_at: string
          string_number: number
          voltage_v?: number | null
        }
        Update: {
          current_a?: number | null
          inverter_id?: string
          power_kw?: number | null
          recorded_at?: string
          string_number?: number
          voltage_v?: number | null
        }
        Relationships: []
      }
      inverter_string_readings_2026_09: {
        Row: {
          current_a: number | null
          inverter_id: string
          power_kw: number | null
          recorded_at: string
          string_number: number
          voltage_v: number | null
        }
        Insert: {
          current_a?: number | null
          inverter_id: string
          power_kw?: number | null
          recorded_at: string
          string_number: number
          voltage_v?: number | null
        }
        Update: {
          current_a?: number | null
          inverter_id?: string
          power_kw?: number | null
          recorded_at?: string
          string_number?: number
          voltage_v?: number | null
        }
        Relationships: []
      }
      inverter_string_readings_2026_10: {
        Row: {
          current_a: number | null
          inverter_id: string
          power_kw: number | null
          recorded_at: string
          string_number: number
          voltage_v: number | null
        }
        Insert: {
          current_a?: number | null
          inverter_id: string
          power_kw?: number | null
          recorded_at: string
          string_number: number
          voltage_v?: number | null
        }
        Update: {
          current_a?: number | null
          inverter_id?: string
          power_kw?: number | null
          recorded_at?: string
          string_number?: number
          voltage_v?: number | null
        }
        Relationships: []
      }
      inverter_string_readings_2026_11: {
        Row: {
          current_a: number | null
          inverter_id: string
          power_kw: number | null
          recorded_at: string
          string_number: number
          voltage_v: number | null
        }
        Insert: {
          current_a?: number | null
          inverter_id: string
          power_kw?: number | null
          recorded_at: string
          string_number: number
          voltage_v?: number | null
        }
        Update: {
          current_a?: number | null
          inverter_id?: string
          power_kw?: number | null
          recorded_at?: string
          string_number?: number
          voltage_v?: number | null
        }
        Relationships: []
      }
      inverters: {
        Row: {
          brand: string
          commissioned_at: string | null
          created_at: string
          current_status: string
          id: string
          last_poll_at: string | null
          last_reading_at: string | null
          model: string | null
          monitoring_credentials_id: string | null
          monitoring_device_id: string | null
          monitoring_site_id: string | null
          polling_enabled: boolean
          polling_interval_minutes: number
          project_id: string | null
          rated_capacity_kw: number
          serial_number: string
          string_count: number
          updated_at: string
        }
        Insert: {
          brand: string
          commissioned_at?: string | null
          created_at?: string
          current_status?: string
          id?: string
          last_poll_at?: string | null
          last_reading_at?: string | null
          model?: string | null
          monitoring_credentials_id?: string | null
          monitoring_device_id?: string | null
          monitoring_site_id?: string | null
          polling_enabled?: boolean
          polling_interval_minutes?: number
          project_id?: string | null
          rated_capacity_kw: number
          serial_number: string
          string_count?: number
          updated_at?: string
        }
        Update: {
          brand?: string
          commissioned_at?: string | null
          created_at?: string
          current_status?: string
          id?: string
          last_poll_at?: string | null
          last_reading_at?: string | null
          model?: string | null
          monitoring_credentials_id?: string | null
          monitoring_device_id?: string | null
          monitoring_site_id?: string | null
          polling_enabled?: boolean
          polling_interval_minutes?: number
          project_id?: string | null
          rated_capacity_kw?: number
          serial_number?: string
          string_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inverters_monitoring_credentials_id_fkey"
            columns: ["monitoring_credentials_id"]
            isOneToOne: false
            referencedRelation: "inverter_monitoring_credentials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inverters_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      invoice_credit_notes: {
        Row: {
          created_at: string
          credit_amount: number
          credit_note_date: string
          credit_note_number: string
          gst_amount: number
          id: string
          invoice_id: string
          pdf_storage_path: string | null
          project_id: string
          raised_by: string
          reason: string
          source: string
          total_credit: number
          zoho_credit_note_id: string | null
        }
        Insert: {
          created_at?: string
          credit_amount: number
          credit_note_date?: string
          credit_note_number: string
          gst_amount?: number
          id?: string
          invoice_id: string
          pdf_storage_path?: string | null
          project_id: string
          raised_by: string
          reason: string
          source?: string
          total_credit: number
          zoho_credit_note_id?: string | null
        }
        Update: {
          created_at?: string
          credit_amount?: number
          credit_note_date?: string
          credit_note_number?: string
          gst_amount?: number
          id?: string
          invoice_id?: string
          pdf_storage_path?: string | null
          project_id?: string
          raised_by?: string
          reason?: string
          source?: string
          total_credit?: number
          zoho_credit_note_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_credit_notes_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_credit_notes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_credit_notes_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_credit_notes_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      invoices: {
        Row: {
          ack_date: string | null
          ack_number: string | null
          amount_outstanding: number
          amount_paid: number
          attribution_status: string
          created_at: string
          description: string | null
          due_date: string
          e_invoice_error: string | null
          e_invoice_status: string | null
          erp_created: boolean
          escalation_level: number
          excluded_from_cash: boolean
          gst_supply_amount: number
          gst_works_amount: number
          id: string
          invoice_date: string
          invoice_number: string
          invoice_type: string
          irn: string | null
          last_escalated_at: string | null
          legal_flagged: boolean
          legal_flagged_at: string | null
          milestone_name: string | null
          notes: string | null
          paid_at: string | null
          payment_schedule_id: string | null
          pdf_storage_path: string | null
          project_id: string | null
          proposal_id: string | null
          raised_by: string
          sent_at: string | null
          sent_via: string | null
          signed_qr_code: string | null
          source: string
          status: string
          subtotal_supply: number
          subtotal_works: number
          tax_amount: number
          total_amount: number
          zoho_customer_gst_treatment: string | null
          zoho_customer_id: string | null
          zoho_customer_name: string | null
          zoho_invoice_id: string | null
        }
        Insert: {
          ack_date?: string | null
          ack_number?: string | null
          amount_outstanding?: number
          amount_paid?: number
          attribution_status?: string
          created_at?: string
          description?: string | null
          due_date: string
          e_invoice_error?: string | null
          e_invoice_status?: string | null
          erp_created?: boolean
          escalation_level?: number
          excluded_from_cash?: boolean
          gst_supply_amount?: number
          gst_works_amount?: number
          id?: string
          invoice_date?: string
          invoice_number: string
          invoice_type: string
          irn?: string | null
          last_escalated_at?: string | null
          legal_flagged?: boolean
          legal_flagged_at?: string | null
          milestone_name?: string | null
          notes?: string | null
          paid_at?: string | null
          payment_schedule_id?: string | null
          pdf_storage_path?: string | null
          project_id?: string | null
          proposal_id?: string | null
          raised_by: string
          sent_at?: string | null
          sent_via?: string | null
          signed_qr_code?: string | null
          source?: string
          status?: string
          subtotal_supply?: number
          subtotal_works?: number
          tax_amount?: number
          total_amount: number
          zoho_customer_gst_treatment?: string | null
          zoho_customer_id?: string | null
          zoho_customer_name?: string | null
          zoho_invoice_id?: string | null
        }
        Update: {
          ack_date?: string | null
          ack_number?: string | null
          amount_outstanding?: number
          amount_paid?: number
          attribution_status?: string
          created_at?: string
          description?: string | null
          due_date?: string
          e_invoice_error?: string | null
          e_invoice_status?: string | null
          erp_created?: boolean
          escalation_level?: number
          excluded_from_cash?: boolean
          gst_supply_amount?: number
          gst_works_amount?: number
          id?: string
          invoice_date?: string
          invoice_number?: string
          invoice_type?: string
          irn?: string | null
          last_escalated_at?: string | null
          legal_flagged?: boolean
          legal_flagged_at?: string | null
          milestone_name?: string | null
          notes?: string | null
          paid_at?: string | null
          payment_schedule_id?: string | null
          pdf_storage_path?: string | null
          project_id?: string | null
          proposal_id?: string | null
          raised_by?: string
          sent_at?: string | null
          sent_via?: string | null
          signed_qr_code?: string | null
          source?: string
          status?: string
          subtotal_supply?: number
          subtotal_works?: number
          tax_amount?: number
          total_amount?: number
          zoho_customer_gst_treatment?: string | null
          zoho_customer_id?: string | null
          zoho_customer_name?: string | null
          zoho_invoice_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_payment_schedule_id_fkey"
            columns: ["payment_schedule_id"]
            isOneToOne: false
            referencedRelation: "proposal_payment_schedule"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      item_categories: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          label: string
          sort_order: number
          value: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          label: string
          sort_order?: number
          value: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          sort_order?: number
          value?: string
        }
        Relationships: []
      }
      item_units: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          sort_order: number
          value: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          value: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          value?: string
        }
        Relationships: []
      }
      language_training_scenarios: {
        Row: {
          created_at: string
          created_by: string | null
          difficulty: string
          dont_say_english: string[] | null
          dont_say_tamil: string[] | null
          id: string
          is_active: boolean
          key_phrases_english: string[] | null
          key_phrases_tamil: string[] | null
          module_id: string
          scenario_title: string
          scenario_type: string
          script_english: string
          script_tamil: string | null
          target_roles: Database["public"]["Enums"]["app_role"][]
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          difficulty?: string
          dont_say_english?: string[] | null
          dont_say_tamil?: string[] | null
          id?: string
          is_active?: boolean
          key_phrases_english?: string[] | null
          key_phrases_tamil?: string[] | null
          module_id: string
          scenario_title: string
          scenario_type: string
          script_english: string
          script_tamil?: string | null
          target_roles?: Database["public"]["Enums"]["app_role"][]
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          difficulty?: string
          dont_say_english?: string[] | null
          dont_say_tamil?: string[] | null
          id?: string
          is_active?: boolean
          key_phrases_english?: string[] | null
          key_phrases_tamil?: string[] | null
          module_id?: string
          scenario_title?: string
          scenario_type?: string
          script_english?: string
          script_tamil?: string | null
          target_roles?: Database["public"]["Enums"]["app_role"][]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "language_training_scenarios_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "language_training_scenarios_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "language_training_scenarios_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "training_modules"
            referencedColumns: ["id"]
          }
        ]
      }
      lead_activities: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_activities_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_activities_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_activities_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      lead_activities_2026_04: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_activities_2026_05: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_activities_2026_06: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_activities_2026_07: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_activities_2026_08: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_activities_2026_09: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_activities_2026_10: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_activities_2026_11: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_activities_default: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          duration_minutes: number | null
          id: string
          lead_id: string
          next_action: string | null
          next_action_date: string | null
          outcome: string | null
          performed_by: string
          summary: string
          updated_at: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by: string
          summary: string
          updated_at?: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          lead_id?: string
          next_action?: string | null
          next_action_date?: string | null
          outcome?: string | null
          performed_by?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string
          assigned_to: string
          id: string
          lead_id: string
          reason: string | null
          unassigned_at: string | null
        }
        Insert: {
          assigned_at?: string
          assigned_by: string
          assigned_to: string
          id?: string
          lead_id: string
          reason?: string | null
          unassigned_at?: string | null
        }
        Update: {
          assigned_at?: string
          assigned_by?: string
          assigned_to?: string
          id?: string
          lead_id?: string
          reason?: string | null
          unassigned_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_assignments_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_assignments_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_assignments_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          }
          ]
      }
      lead_closure_approvals: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          band_at_request: string
          created_at: string
          final_base_price: number
          gross_margin_at_request: number
          id: string
          lead_id: string
          reason: string | null
          rejected_at: string | null
          requested_at: string
          requested_by: string
          status: string
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          band_at_request: string
          created_at?: string
          final_base_price: number
          gross_margin_at_request: number
          id?: string
          lead_id: string
          reason?: string | null
          rejected_at?: string | null
          requested_at?: string
          requested_by: string
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          band_at_request?: string
          created_at?: string
          final_base_price?: number
          gross_margin_at_request?: number
          id?: string
          lead_id?: string
          reason?: string | null
          rejected_at?: string | null
          requested_at?: string
          requested_by?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_closure_approvals_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_closure_approvals_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_closure_approvals_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_closure_approvals_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_closure_approvals_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      lead_competitors: {
        Row: {
          competitor_name: string
          created_at: string
          id: string
          lead_id: string
          lost_to_them: boolean
          notes: string | null
          quoted_amount: number | null
          quoted_size_kwp: number | null
        }
        Insert: {
          competitor_name: string
          created_at?: string
          id?: string
          lead_id: string
          lost_to_them?: boolean
          notes?: string | null
          quoted_amount?: number | null
          quoted_size_kwp?: number | null
        }
        Update: {
          competitor_name?: string
          created_at?: string
          id?: string
          lead_id?: string
          lost_to_them?: boolean
          notes?: string | null
          quoted_amount?: number | null
          quoted_size_kwp?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_competitors_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          }
          ]
      }
      lead_documents: {
        Row: {
          created_at: string
          document_type: string
          file_name: string
          file_size_bytes: number | null
          id: string
          lead_id: string
          mime_type: string | null
          notes: string | null
          storage_path: string
          uploaded_by: string
        }
        Insert: {
          created_at?: string
          document_type: string
          file_name: string
          file_size_bytes?: number | null
          id?: string
          lead_id: string
          mime_type?: string | null
          notes?: string | null
          storage_path: string
          uploaded_by: string
        }
        Update: {
          created_at?: string
          document_type?: string
          file_name?: string
          file_size_bytes?: number | null
          id?: string
          lead_id?: string
          mime_type?: string | null
          notes?: string | null
          storage_path?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_documents_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      lead_loss_reasons: {
        Row: {
          competitor_id: string | null
          competitor_price: number | null
          id: string
          lead_id: string
          logged_at: string
          logged_by: string
          notes: string | null
          price_gap: number | null
          primary_reason: string
        }
        Insert: {
          competitor_id?: string | null
          competitor_price?: number | null
          id?: string
          lead_id: string
          logged_at?: string
          logged_by: string
          notes?: string | null
          price_gap?: number | null
          primary_reason: string
        }
        Update: {
          competitor_id?: string | null
          competitor_price?: number | null
          id?: string
          lead_id?: string
          logged_at?: string
          logged_by?: string
          notes?: string | null
          price_gap?: number | null
          primary_reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_loss_reasons_competitor_id_fkey"
            columns: ["competitor_id"]
            isOneToOne: false
            referencedRelation: "lead_competitors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_loss_reasons_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_loss_reasons_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_loss_reasons_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      lead_quote_revisions: {
        Row: {
          created_at: string
          created_by: string | null
          document_id: string | null
          id: string
          lead_id: string
          quote_amount: number
          quote_status: string
          revision_label: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          document_id?: string | null
          id?: string
          lead_id: string
          quote_amount: number
          quote_status?: string
          revision_label: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          document_id?: string | null
          id?: string
          lead_id?: string
          quote_amount?: number
          quote_status?: string
          revision_label?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_quote_revisions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_quote_revisions_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_quote_revisions_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_referrals: {
        Row: {
          created_at: string
          id: string
          lead_id: string
          notes: string | null
          pan_number: string | null
          referred_at: string
          referrer_customer_profile_id: string | null
          referrer_name: string
          referrer_phone: string
          reward_amount: number | null
          reward_paid: boolean
          reward_paid_at: string | null
          tds_deducted: number | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          lead_id: string
          notes?: string | null
          pan_number?: string | null
          referred_at?: string
          referrer_customer_profile_id?: string | null
          referrer_name: string
          referrer_phone: string
          reward_amount?: number | null
          reward_paid?: boolean
          reward_paid_at?: string | null
          tds_deducted?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          lead_id?: string
          notes?: string | null
          pan_number?: string | null
          referred_at?: string
          referrer_customer_profile_id?: string | null
          referrer_name?: string
          referrer_phone?: string
          reward_amount?: number | null
          reward_paid?: boolean
          reward_paid_at?: string | null
          tds_deducted?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_referrals_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_referrals_referrer_customer_profile_id_fkey"
            columns: ["referrer_customer_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      lead_site_surveys: {
        Row: {
          ac_routing_finalized: boolean | null
          ac_routing_photo_path: string | null
          additional_inverter_remarks: string | null
          additional_inverter_required: boolean | null
          additional_panels_remarks: string | null
          additional_panels_required: boolean | null
          afternoon_shade: boolean | null
          building_height_ft: number | null
          cable_routing_notes: string | null
          cable_size_changes: string | null
          contact_person_name: string | null
          contact_phone: string | null
          created_at: string
          customer_signature: string | null
          dc_routing_finalized: boolean | null
          dc_routing_photo_path: string | null
          dg_eb_checked: boolean | null
          dg_eb_photo_path: string | null
          discom_name: string | null
          earthing_condition: string | null
          earthing_pit_finalized: boolean | null
          earthing_pit_photo_path: string | null
          earthing_type: string | null
          electrical_panel_photo_path: string | null
          estimated_generation_kwh_year: number | null
          existing_load_kw: number | null
          existing_structure_condition: string | null
          fixing_arrangement_discussed: boolean | null
          gps_lat: number | null
          gps_lng: number | null
          id: string
          inverter_location: string | null
          inverter_location_finalized: boolean | null
          inverter_location_photo_path: string | null
          is_final: boolean
          la_location_finalized: boolean | null
          la_location_photo_path: string | null
          lead_id: string
          meter_photo_path: string | null
          meter_type: string | null
          morning_shade: boolean | null
          mounting_feasibility_checked: boolean | null
          mounting_procedure_explained: boolean | null
          net_metering_eligible: boolean | null
          notes: string | null
          number_of_floors: number | null
          other_special_requests: string | null
          panel_placement_notes: string | null
          recommended_size_kwp: number | null
          recommended_system_type:
            | Database["public"]["Enums"]["system_type"]
            | null
          roof_age_years: number | null
          roof_area_sqft: number | null
          roof_condition: string | null
          roof_condition_photo_path: string | null
          roof_orientation: string | null
          roof_photo_path: string | null
          roof_tilt_degrees: number | null
          roof_type: string | null
          routing_changes: string | null
          sanctioned_load_kw: number | null
          shade_sources: string[] | null
          shading_assessment: string | null
          shading_notes: string | null
          shadow_analysis_done: boolean | null
          shadow_area_photo_path: string | null
          site_access_notes: string | null
          site_overview_photo_path: string | null
          spare_feeder_available: boolean | null
          spare_feeder_photo_path: string | null
          spare_feeder_rating: string | null
          spare_feeder_rating_photo_path: string | null
          structure_by: string | null
          structure_type: string | null
          supply_voltage: string | null
          survey_date: string
          survey_status: string | null
          surveyed_by: string
          surveyor_signature: string | null
          termination_point_finalized: boolean | null
          termination_point_photo_path: string | null
          updated_at: string
          usable_area_sqft: number | null
        }
        Insert: {
          ac_routing_finalized?: boolean | null
          ac_routing_photo_path?: string | null
          additional_inverter_remarks?: string | null
          additional_inverter_required?: boolean | null
          additional_panels_remarks?: string | null
          additional_panels_required?: boolean | null
          afternoon_shade?: boolean | null
          building_height_ft?: number | null
          cable_routing_notes?: string | null
          cable_size_changes?: string | null
          contact_person_name?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_signature?: string | null
          dc_routing_finalized?: boolean | null
          dc_routing_photo_path?: string | null
          dg_eb_checked?: boolean | null
          dg_eb_photo_path?: string | null
          discom_name?: string | null
          earthing_condition?: string | null
          earthing_pit_finalized?: boolean | null
          earthing_pit_photo_path?: string | null
          earthing_type?: string | null
          electrical_panel_photo_path?: string | null
          estimated_generation_kwh_year?: number | null
          existing_load_kw?: number | null
          existing_structure_condition?: string | null
          fixing_arrangement_discussed?: boolean | null
          gps_lat?: number | null
          gps_lng?: number | null
          id?: string
          inverter_location?: string | null
          inverter_location_finalized?: boolean | null
          inverter_location_photo_path?: string | null
          is_final?: boolean
          la_location_finalized?: boolean | null
          la_location_photo_path?: string | null
          lead_id: string
          meter_photo_path?: string | null
          meter_type?: string | null
          morning_shade?: boolean | null
          mounting_feasibility_checked?: boolean | null
          mounting_procedure_explained?: boolean | null
          net_metering_eligible?: boolean | null
          notes?: string | null
          number_of_floors?: number | null
          other_special_requests?: string | null
          panel_placement_notes?: string | null
          recommended_size_kwp?: number | null
          recommended_system_type?:
            | Database["public"]["Enums"]["system_type"]
            | null
          roof_age_years?: number | null
          roof_area_sqft?: number | null
          roof_condition?: string | null
          roof_condition_photo_path?: string | null
          roof_orientation?: string | null
          roof_photo_path?: string | null
          roof_tilt_degrees?: number | null
          roof_type?: string | null
          routing_changes?: string | null
          sanctioned_load_kw?: number | null
          shade_sources?: string[] | null
          shading_assessment?: string | null
          shading_notes?: string | null
          shadow_analysis_done?: boolean | null
          shadow_area_photo_path?: string | null
          site_access_notes?: string | null
          site_overview_photo_path?: string | null
          spare_feeder_available?: boolean | null
          spare_feeder_photo_path?: string | null
          spare_feeder_rating?: string | null
          spare_feeder_rating_photo_path?: string | null
          structure_by?: string | null
          structure_type?: string | null
          supply_voltage?: string | null
          survey_date: string
          survey_status?: string | null
          surveyed_by: string
          surveyor_signature?: string | null
          termination_point_finalized?: boolean | null
          termination_point_photo_path?: string | null
          updated_at?: string
          usable_area_sqft?: number | null
        }
        Update: {
          ac_routing_finalized?: boolean | null
          ac_routing_photo_path?: string | null
          additional_inverter_remarks?: string | null
          additional_inverter_required?: boolean | null
          additional_panels_remarks?: string | null
          additional_panels_required?: boolean | null
          afternoon_shade?: boolean | null
          building_height_ft?: number | null
          cable_routing_notes?: string | null
          cable_size_changes?: string | null
          contact_person_name?: string | null
          contact_phone?: string | null
          created_at?: string
          customer_signature?: string | null
          dc_routing_finalized?: boolean | null
          dc_routing_photo_path?: string | null
          dg_eb_checked?: boolean | null
          dg_eb_photo_path?: string | null
          discom_name?: string | null
          earthing_condition?: string | null
          earthing_pit_finalized?: boolean | null
          earthing_pit_photo_path?: string | null
          earthing_type?: string | null
          electrical_panel_photo_path?: string | null
          estimated_generation_kwh_year?: number | null
          existing_load_kw?: number | null
          existing_structure_condition?: string | null
          fixing_arrangement_discussed?: boolean | null
          gps_lat?: number | null
          gps_lng?: number | null
          id?: string
          inverter_location?: string | null
          inverter_location_finalized?: boolean | null
          inverter_location_photo_path?: string | null
          is_final?: boolean
          la_location_finalized?: boolean | null
          la_location_photo_path?: string | null
          lead_id?: string
          meter_photo_path?: string | null
          meter_type?: string | null
          morning_shade?: boolean | null
          mounting_feasibility_checked?: boolean | null
          mounting_procedure_explained?: boolean | null
          net_metering_eligible?: boolean | null
          notes?: string | null
          number_of_floors?: number | null
          other_special_requests?: string | null
          panel_placement_notes?: string | null
          recommended_size_kwp?: number | null
          recommended_system_type?:
            | Database["public"]["Enums"]["system_type"]
            | null
          roof_age_years?: number | null
          roof_area_sqft?: number | null
          roof_condition?: string | null
          roof_condition_photo_path?: string | null
          roof_orientation?: string | null
          roof_photo_path?: string | null
          roof_tilt_degrees?: number | null
          roof_type?: string | null
          routing_changes?: string | null
          sanctioned_load_kw?: number | null
          shade_sources?: string[] | null
          shading_assessment?: string | null
          shading_notes?: string | null
          shadow_analysis_done?: boolean | null
          shadow_area_photo_path?: string | null
          site_access_notes?: string | null
          site_overview_photo_path?: string | null
          spare_feeder_available?: boolean | null
          spare_feeder_photo_path?: string | null
          spare_feeder_rating?: string | null
          spare_feeder_rating_photo_path?: string | null
          structure_by?: string | null
          structure_type?: string | null
          supply_voltage?: string | null
          survey_date?: string
          survey_status?: string | null
          surveyed_by?: string
          surveyor_signature?: string | null
          termination_point_finalized?: boolean | null
          termination_point_photo_path?: string | null
          updated_at?: string
          usable_area_sqft?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_site_surveys_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_site_surveys_surveyed_by_fkey"
            columns: ["surveyed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_site_surveys_surveyed_by_fkey"
            columns: ["surveyed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      lead_source_analytics: {
        Row: {
          avg_days_to_close: number | null
          avg_deal_size_kwp: number | null
          created_at: string
          id: string
          leads_count: number
          lost_count: number
          month_year: string
          proposals_sent_count: number
          qualified_count: number
          segment: Database["public"]["Enums"]["customer_segment"]
          source: Database["public"]["Enums"]["lead_source"]
          total_won_value: number
          updated_at: string
          won_count: number
        }
        Insert: {
          avg_days_to_close?: number | null
          avg_deal_size_kwp?: number | null
          created_at?: string
          id?: string
          leads_count?: number
          lost_count?: number
          month_year: string
          proposals_sent_count?: number
          qualified_count?: number
          segment: Database["public"]["Enums"]["customer_segment"]
          source: Database["public"]["Enums"]["lead_source"]
          total_won_value?: number
          updated_at?: string
          won_count?: number
        }
        Update: {
          avg_days_to_close?: number | null
          avg_deal_size_kwp?: number | null
          created_at?: string
          id?: string
          leads_count?: number
          lost_count?: number
          month_year?: string
          proposals_sent_count?: number
          qualified_count?: number
          segment?: Database["public"]["Enums"]["customer_segment"]
          source?: Database["public"]["Enums"]["lead_source"]
          total_won_value?: number
          updated_at?: string
          won_count?: number
        }
        Relationships: []
      }
      lead_status_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          from_status: Database["public"]["Enums"]["lead_status"] | null
          id: string
          lead_id: string
          reason: string | null
          to_status: Database["public"]["Enums"]["lead_status"]
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["lead_status"] | null
          id?: string
          lead_id: string
          reason?: string | null
          to_status: Database["public"]["Enums"]["lead_status"]
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["lead_status"] | null
          id?: string
          lead_id?: string
          reason?: string | null
          to_status?: Database["public"]["Enums"]["lead_status"]
        }
        Relationships: [
          {
            foreignKeyName: "lead_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_status_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          }
          ]
      }
      lead_win_loss_patterns: {
        Row: {
          ai_model: string
          ai_narrative: string
          ai_pricing_insight: string | null
          ai_tokens_used: number | null
          created_at: string
          id: string
          period_end: string
          period_start: string
          segment: string | null
          similar_won_examples: Json
          top_loss_reasons: Json
          total_leads_lost: number
          total_leads_won: number
          total_value_lost: number
          total_value_won: number
        }
        Insert: {
          ai_model: string
          ai_narrative: string
          ai_pricing_insight?: string | null
          ai_tokens_used?: number | null
          created_at?: string
          id?: string
          period_end: string
          period_start: string
          segment?: string | null
          similar_won_examples?: Json
          top_loss_reasons?: Json
          total_leads_lost?: number
          total_leads_won?: number
          total_value_lost?: number
          total_value_won?: number
        }
        Update: {
          ai_model?: string
          ai_narrative?: string
          ai_pricing_insight?: string | null
          ai_tokens_used?: number | null
          created_at?: string
          id?: string
          period_end?: string
          period_start?: string
          segment?: string | null
          similar_won_examples?: Json
          top_loss_reasons?: Json
          total_leads_lost?: number
          total_leads_won?: number
          total_value_lost?: number
          total_value_won?: number
        }
        Relationships: []
      }
      leads: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          ai_score: number | null
          ai_score_reason: string | null
          ai_scored_at: string | null
          ai_scored_model: string | null
          alternate_phone: string | null
          assigned_to: string | null
          automation_pause_reason: string | null
          automation_paused: boolean
          base_quote_price: number | null
          billing_address: string | null
          channel_partner_id: string | null
          city: string
          close_probability: number | null
          closed_date: string | null
          company_id: string | null
          consultant_commission_amount: number | null
          consultant_commission_locked_at: string | null
          consultant_commission_locked_by: string | null
          converted_at: string | null
          converted_to_project: boolean
          created_at: string
          customer_name: string
          data_verified_at: string | null
          data_verified_by: string | null
          deleted_at: string | null
          design_confirmed_at: string | null
          design_confirmed_by: string | null
          design_notes: string | null
          disqualification_reason: string | null
          draft_proposal_id: string | null
          drive_folder_id: string | null
          drive_folder_url: string | null
          electricity_bill_number: string | null
          email: string | null
          estimated_size_kwp: number | null
          expected_close_date: string | null
          hubspot_deal_id: string | null
          id: string
          is_archived: boolean | null
          is_qualified: boolean
          last_contacted_at: string | null
          map_link: string | null
          margin_skipped_at: string | null
          margin_skipped_by: string | null
          mounting_type: string | null
          next_followup_date: string | null
          notes: string | null
          phone: string
          pincode: string | null
          project_name: string | null
          proposal_gate_bypassed: boolean
          segment: Database["public"]["Enums"]["customer_segment"]
          shipping_address: string | null
          source: Database["public"]["Enums"]["lead_source"]
          state: string
          status: Database["public"]["Enums"]["lead_status"]
          status_updated_at: string
          system_category: string | null
          system_type: Database["public"]["Enums"]["system_type"] | null
          updated_at: string
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          ai_score?: number | null
          ai_score_reason?: string | null
          ai_scored_at?: string | null
          ai_scored_model?: string | null
          alternate_phone?: string | null
          assigned_to?: string | null
          automation_pause_reason?: string | null
          automation_paused?: boolean
          base_quote_price?: number | null
          billing_address?: string | null
          channel_partner_id?: string | null
          city?: string
          close_probability?: number | null
          closed_date?: string | null
          company_id?: string | null
          consultant_commission_amount?: number | null
          consultant_commission_locked_at?: string | null
          consultant_commission_locked_by?: string | null
          converted_at?: string | null
          converted_to_project?: boolean
          created_at?: string
          customer_name: string
          data_verified_at?: string | null
          data_verified_by?: string | null
          deleted_at?: string | null
          design_confirmed_at?: string | null
          design_confirmed_by?: string | null
          design_notes?: string | null
          disqualification_reason?: string | null
          draft_proposal_id?: string | null
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          electricity_bill_number?: string | null
          email?: string | null
          estimated_size_kwp?: number | null
          expected_close_date?: string | null
          hubspot_deal_id?: string | null
          id?: string
          is_archived?: boolean | null
          is_qualified?: boolean
          last_contacted_at?: string | null
          map_link?: string | null
          margin_skipped_at?: string | null
          margin_skipped_by?: string | null
          mounting_type?: string | null
          next_followup_date?: string | null
          notes?: string | null
          phone: string
          pincode?: string | null
          project_name?: string | null
          proposal_gate_bypassed?: boolean
          segment: Database["public"]["Enums"]["customer_segment"]
          shipping_address?: string | null
          source: Database["public"]["Enums"]["lead_source"]
          state?: string
          status?: Database["public"]["Enums"]["lead_status"]
          status_updated_at?: string
          system_category?: string | null
          system_type?: Database["public"]["Enums"]["system_type"] | null
          updated_at?: string
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          ai_score?: number | null
          ai_score_reason?: string | null
          ai_scored_at?: string | null
          ai_scored_model?: string | null
          alternate_phone?: string | null
          assigned_to?: string | null
          automation_pause_reason?: string | null
          automation_paused?: boolean
          base_quote_price?: number | null
          billing_address?: string | null
          channel_partner_id?: string | null
          city?: string
          close_probability?: number | null
          closed_date?: string | null
          company_id?: string | null
          consultant_commission_amount?: number | null
          consultant_commission_locked_at?: string | null
          consultant_commission_locked_by?: string | null
          converted_at?: string | null
          converted_to_project?: boolean
          created_at?: string
          customer_name?: string
          data_verified_at?: string | null
          data_verified_by?: string | null
          deleted_at?: string | null
          design_confirmed_at?: string | null
          design_confirmed_by?: string | null
          design_notes?: string | null
          disqualification_reason?: string | null
          draft_proposal_id?: string | null
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          electricity_bill_number?: string | null
          email?: string | null
          estimated_size_kwp?: number | null
          expected_close_date?: string | null
          hubspot_deal_id?: string | null
          id?: string
          is_archived?: boolean | null
          is_qualified?: boolean
          last_contacted_at?: string | null
          map_link?: string | null
          margin_skipped_at?: string | null
          margin_skipped_by?: string | null
          mounting_type?: string | null
          next_followup_date?: string | null
          notes?: string | null
          phone?: string
          pincode?: string | null
          project_name?: string | null
          proposal_gate_bypassed?: boolean
          segment?: Database["public"]["Enums"]["customer_segment"]
          shipping_address?: string | null
          source?: Database["public"]["Enums"]["lead_source"]
          state?: string
          status?: Database["public"]["Enums"]["lead_status"]
          status_updated_at?: string
          system_category?: string | null
          system_type?: Database["public"]["Enums"]["system_type"] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leads_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_channel_partner_id_fkey"
            columns: ["channel_partner_id"]
            isOneToOne: false
            referencedRelation: "channel_partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_channel_partner_id_fkey"
            columns: ["channel_partner_id"]
            isOneToOne: false
            referencedRelation: "channel_partners_safe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_consultant_commission_locked_by_fkey"
            columns: ["consultant_commission_locked_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_consultant_commission_locked_by_fkey"
            columns: ["consultant_commission_locked_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_design_confirmed_by_fkey"
            columns: ["design_confirmed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_design_confirmed_by_fkey"
            columns: ["design_confirmed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_margin_skipped_by_fkey"
            columns: ["margin_skipped_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_margin_skipped_by_fkey"
            columns: ["margin_skipped_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      learning_modules: {
        Row: {
          active: boolean
          body_md: string
          category: string
          created_at: string
          difficulty: string
          id: string
          language: string
          onboarding_track: string | null
          pass_score_pct: number
          quiz_questions: Json | null
          sequence_order: number | null
          target_role: string
          title: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          body_md: string
          category: string
          created_at?: string
          difficulty?: string
          id?: string
          language?: string
          onboarding_track?: string | null
          pass_score_pct?: number
          quiz_questions?: Json | null
          sequence_order?: number | null
          target_role: string
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          body_md?: string
          category?: string
          created_at?: string
          difficulty?: string
          id?: string
          language?: string
          onboarding_track?: string | null
          pass_score_pct?: number
          quiz_questions?: Json | null
          sequence_order?: number | null
          target_role?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      learning_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          employee_id: string
          id: string
          module_id: string
          passed: boolean | null
          quiz_score: number | null
          sent_at: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          employee_id: string
          id?: string
          module_id: string
          passed?: boolean | null
          quiz_score?: number | null
          sent_at?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          employee_id?: string
          id?: string
          module_id?: string
          passed?: boolean | null
          quiz_score?: number | null
          sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "learning_progress_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "learning_modules"
            referencedColumns: ["id"]
          }
        ]
      }
      leave_balances: {
        Row: {
          balance_days: number
          employee_id: string
          id: string
          last_accrual_date: string | null
          last_updated_at: string
          leave_type: Database["public"]["Enums"]["leave_type"]
        }
        Insert: {
          balance_days?: number
          employee_id: string
          id?: string
          last_accrual_date?: string | null
          last_updated_at?: string
          leave_type: Database["public"]["Enums"]["leave_type"]
        }
        Update: {
          balance_days?: number
          employee_id?: string
          id?: string
          last_accrual_date?: string | null
          last_updated_at?: string
          leave_type?: Database["public"]["Enums"]["leave_type"]
        }
        Relationships: [
          {
            foreignKeyName: "leave_balances_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_balances_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      leave_ledger: {
        Row: {
          balance_after: number
          created_at: string
          days: number
          description: string
          employee_id: string
          entry_type: string
          id: string
          leave_request_id: string | null
          leave_type: Database["public"]["Enums"]["leave_type"]
          recorded_by: string | null
          reversal_of_id: string | null
          transaction_date: string
        }
        Insert: {
          balance_after: number
          created_at?: string
          days: number
          description: string
          employee_id: string
          entry_type: string
          id?: string
          leave_request_id?: string | null
          leave_type: Database["public"]["Enums"]["leave_type"]
          recorded_by?: string | null
          reversal_of_id?: string | null
          transaction_date?: string
        }
        Update: {
          balance_after?: number
          created_at?: string
          days?: number
          description?: string
          employee_id?: string
          entry_type?: string
          id?: string
          leave_request_id?: string | null
          leave_type?: Database["public"]["Enums"]["leave_type"]
          recorded_by?: string | null
          reversal_of_id?: string | null
          transaction_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_ledger_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_ledger_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_ledger_leave_request_id_fkey"
            columns: ["leave_request_id"]
            isOneToOne: false
            referencedRelation: "leave_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_ledger_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_ledger_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_ledger_reversal_of_id_fkey"
            columns: ["reversal_of_id"]
            isOneToOne: false
            referencedRelation: "leave_ledger"
            referencedColumns: ["id"]
          }
        ]
      }
      leave_requests: {
        Row: {
          applied_at: string
          approved_at: string | null
          approved_by: string | null
          backup_assigned_to: string | null
          created_at: string
          days_requested: number
          employee_id: string
          from_date: string
          half_day_session: string | null
          id: string
          is_half_day: boolean
          leave_type: Database["public"]["Enums"]["leave_type"]
          reason: string
          rejected_reason: string | null
          status: string
          sync_status: string
          to_date: string
          updated_at: string
        }
        Insert: {
          applied_at?: string
          approved_at?: string | null
          approved_by?: string | null
          backup_assigned_to?: string | null
          created_at?: string
          days_requested: number
          employee_id: string
          from_date: string
          half_day_session?: string | null
          id?: string
          is_half_day?: boolean
          leave_type: Database["public"]["Enums"]["leave_type"]
          reason: string
          rejected_reason?: string | null
          status?: string
          sync_status?: string
          to_date: string
          updated_at?: string
        }
        Update: {
          applied_at?: string
          approved_at?: string | null
          approved_by?: string | null
          backup_assigned_to?: string | null
          created_at?: string
          days_requested?: number
          employee_id?: string
          from_date?: string
          half_day_session?: string | null
          id?: string
          is_half_day?: boolean
          leave_type?: Database["public"]["Enums"]["leave_type"]
          reason?: string
          rejected_reason?: string | null
          status?: string
          sync_status?: string
          to_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_requests_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_backup_assigned_to_fkey"
            columns: ["backup_assigned_to"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_backup_assigned_to_fkey"
            columns: ["backup_assigned_to"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      letters_of_intent: {
        Row: {
          converted_at: string | null
          converted_to_po: boolean
          created_at: string
          description: string
          estimated_value: number
          id: string
          issued_by: string
          loi_number: string
          notes: string | null
          pdf_storage_path: string | null
          po_id: string | null
          project_id: string
          validity_date: string
          vendor_id: string
        }
        Insert: {
          converted_at?: string | null
          converted_to_po?: boolean
          created_at?: string
          description: string
          estimated_value: number
          id?: string
          issued_by: string
          loi_number: string
          notes?: string | null
          pdf_storage_path?: string | null
          po_id?: string | null
          project_id: string
          validity_date: string
          vendor_id: string
        }
        Update: {
          converted_at?: string | null
          converted_to_po?: boolean
          created_at?: string
          description?: string
          estimated_value?: number
          id?: string
          issued_by?: string
          loi_number?: string
          notes?: string | null
          pdf_storage_path?: string | null
          po_id?: string | null
          project_id?: string
          validity_date?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "letters_of_intent_issued_by_fkey"
            columns: ["issued_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "letters_of_intent_issued_by_fkey"
            columns: ["issued_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "letters_of_intent_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "letters_of_intent_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "letters_of_intent_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      liaison_documents: {
        Row: {
          created_at: string
          document_name: string
          document_type: string
          file_size_bytes: number | null
          id: string
          net_metering_id: string
          notes: string | null
          project_id: string
          rejection_reason: string | null
          status: string
          storage_path: string
          submitted_date: string | null
          submitted_to: string | null
          updated_at: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          document_name: string
          document_type: string
          file_size_bytes?: number | null
          id?: string
          net_metering_id: string
          notes?: string | null
          project_id: string
          rejection_reason?: string | null
          status?: string
          storage_path: string
          submitted_date?: string | null
          submitted_to?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          document_name?: string
          document_type?: string
          file_size_bytes?: number | null
          id?: string
          net_metering_id?: string
          notes?: string | null
          project_id?: string
          rejection_reason?: string | null
          status?: string
          storage_path?: string
          submitted_date?: string | null
          submitted_to?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "liaison_documents_net_metering_id_fkey"
            columns: ["net_metering_id"]
            isOneToOne: false
            referencedRelation: "net_metering_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liaison_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liaison_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liaison_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      liaison_objections: {
        Row: {
          created_at: string
          days_open: number | null
          id: string
          logged_by: string
          net_metering_id: string
          objection_date: string
          objection_description: string
          objection_letter_path: string | null
          objection_source: string
          objection_type: string
          project_id: string
          resolved: boolean
          resolved_date: string | null
          response_date: string | null
          response_storage_path: string | null
          response_submitted: boolean
          updated_at: string
        }
        Insert: {
          created_at?: string
          days_open?: number | null
          id?: string
          logged_by: string
          net_metering_id: string
          objection_date: string
          objection_description: string
          objection_letter_path?: string | null
          objection_source: string
          objection_type: string
          project_id: string
          resolved?: boolean
          resolved_date?: string | null
          response_date?: string | null
          response_storage_path?: string | null
          response_submitted?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          days_open?: number | null
          id?: string
          logged_by?: string
          net_metering_id?: string
          objection_date?: string
          objection_description?: string
          objection_letter_path?: string | null
          objection_source?: string
          objection_type?: string
          project_id?: string
          resolved?: boolean
          resolved_date?: string | null
          response_date?: string | null
          response_storage_path?: string | null
          response_submitted?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "liaison_objections_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liaison_objections_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liaison_objections_net_metering_id_fkey"
            columns: ["net_metering_id"]
            isOneToOne: false
            referencedRelation: "net_metering_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "liaison_objections_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      marketing_campaign_deliveries: {
        Row: {
          campaign_id: string
          channel: string
          converted: boolean
          created_at: string
          delivery_status: string
          id: string
          lead_id: string | null
          project_id: string | null
          responded: boolean
          responded_at: string | null
          response_summary: string | null
          sent_at: string
          sent_by_employee: string | null
        }
        Insert: {
          campaign_id: string
          channel: string
          converted?: boolean
          created_at?: string
          delivery_status?: string
          id?: string
          lead_id?: string | null
          project_id?: string | null
          responded?: boolean
          responded_at?: string | null
          response_summary?: string | null
          sent_at?: string
          sent_by_employee?: string | null
        }
        Update: {
          campaign_id?: string
          channel?: string
          converted?: boolean
          created_at?: string
          delivery_status?: string
          id?: string
          lead_id?: string | null
          project_id?: string | null
          responded?: boolean
          responded_at?: string | null
          response_summary?: string | null
          sent_at?: string
          sent_by_employee?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_campaign_deliveries_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaign_deliveries_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaign_deliveries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaign_deliveries_sent_by_employee_fkey"
            columns: ["sent_by_employee"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaign_deliveries_sent_by_employee_fkey"
            columns: ["sent_by_employee"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      marketing_campaigns: {
        Row: {
          campaign_name: string
          campaign_type: string
          channel: string
          converted_count: number
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string
          id: string
          message_template: string
          responded_count: number
          sent_count: number
          start_date: string
          status: string
          target_count: number
          target_segment: Database["public"]["Enums"]["customer_segment"] | null
          target_source: Database["public"]["Enums"]["lead_source"] | null
          target_status: string | null
          updated_at: string
        }
        Insert: {
          campaign_name: string
          campaign_type: string
          channel?: string
          converted_count?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date: string
          id?: string
          message_template: string
          responded_count?: number
          sent_count?: number
          start_date: string
          status?: string
          target_count?: number
          target_segment?:
            | Database["public"]["Enums"]["customer_segment"]
            | null
          target_source?: Database["public"]["Enums"]["lead_source"] | null
          target_status?: string | null
          updated_at?: string
        }
        Update: {
          campaign_name?: string
          campaign_type?: string
          channel?: string
          converted_count?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string
          id?: string
          message_template?: string
          responded_count?: number
          sent_count?: number
          start_date?: string
          status?: string
          target_count?: number
          target_segment?:
            | Database["public"]["Enums"]["customer_segment"]
            | null
          target_source?: Database["public"]["Enums"]["lead_source"] | null
          target_status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_campaigns_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaigns_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      material_requisitions: {
        Row: {
          converted_po_id: string | null
          created_at: string
          id: string
          items: Json
          notes: string | null
          project_id: string
          requested_by: string
          review_notes: string | null
          reviewed_at: string | null
          reviewer_id: string | null
          status: Database["public"]["Enums"]["material_requisition_status"]
          updated_at: string
          urgency: Database["public"]["Enums"]["material_requisition_urgency"]
        }
        Insert: {
          converted_po_id?: string | null
          created_at?: string
          id?: string
          items?: Json
          notes?: string | null
          project_id: string
          requested_by: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: Database["public"]["Enums"]["material_requisition_status"]
          updated_at?: string
          urgency?: Database["public"]["Enums"]["material_requisition_urgency"]
        }
        Update: {
          converted_po_id?: string | null
          created_at?: string
          id?: string
          items?: Json
          notes?: string | null
          project_id?: string
          requested_by?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: Database["public"]["Enums"]["material_requisition_status"]
          updated_at?: string
          urgency?: Database["public"]["Enums"]["material_requisition_urgency"]
        }
        Relationships: [
          {
            foreignKeyName: "material_requisitions_converted_po_id_fkey"
            columns: ["converted_po_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_requisitions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_requisitions_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_requisitions_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_requisitions_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_requisitions_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      message_delivery_log: {
        Row: {
          campaign_delivery_id: string | null
          campaign_id: string | null
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          delivery_confirmed: boolean
          delivery_confirmed_at: string | null
          delivery_method: string
          drip_sequence_id: string | null
          drip_step_id: string | null
          employee_forwarded: boolean
          employee_phone: string | null
          enrollment_id: string | null
          entity_id: string
          entity_type: string
          forwarded_at: string | null
          id: string
          message_type: string
          n8n_delivery_status: string | null
          n8n_sent_at: string
          notes: string | null
          sent_to_employee_id: string | null
          wati_message_id: string | null
        }
        Insert: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id: string
          entity_type: string
          forwarded_at?: string | null
          id?: string
          message_type: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Update: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id?: string
          entity_type?: string
          forwarded_at?: string | null
          id?: string
          message_type?: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "message_delivery_log_campaign_delivery_id_fkey"
            columns: ["campaign_delivery_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaign_deliveries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_drip_sequence_id_fkey"
            columns: ["drip_sequence_id"]
            isOneToOne: false
            referencedRelation: "drip_sequences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_drip_step_id_fkey"
            columns: ["drip_step_id"]
            isOneToOne: false
            referencedRelation: "drip_sequence_steps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "drip_sequence_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_sent_to_employee_id_fkey"
            columns: ["sent_to_employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_sent_to_employee_id_fkey"
            columns: ["sent_to_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      message_delivery_log_default: {
        Row: {
          campaign_delivery_id: string | null
          campaign_id: string | null
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          delivery_confirmed: boolean
          delivery_confirmed_at: string | null
          delivery_method: string
          drip_sequence_id: string | null
          drip_step_id: string | null
          employee_forwarded: boolean
          employee_phone: string | null
          enrollment_id: string | null
          entity_id: string
          entity_type: string
          forwarded_at: string | null
          id: string
          message_type: string
          n8n_delivery_status: string | null
          n8n_sent_at: string
          notes: string | null
          sent_to_employee_id: string | null
          wati_message_id: string | null
        }
        Insert: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id: string
          entity_type: string
          forwarded_at?: string | null
          id?: string
          message_type: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Update: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id?: string
          entity_type?: string
          forwarded_at?: string | null
          id?: string
          message_type?: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Relationships: []
      }
      message_delivery_log_unpartitioned_backup: {
        Row: {
          campaign_delivery_id: string | null
          campaign_id: string | null
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          delivery_confirmed: boolean
          delivery_confirmed_at: string | null
          delivery_method: string
          drip_sequence_id: string | null
          drip_step_id: string | null
          employee_forwarded: boolean
          employee_phone: string | null
          enrollment_id: string | null
          entity_id: string
          entity_type: string
          forwarded_at: string | null
          id: string
          message_type: string
          n8n_delivery_status: string | null
          n8n_sent_at: string
          notes: string | null
          sent_to_employee_id: string | null
          wati_message_id: string | null
        }
        Insert: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id: string
          entity_type: string
          forwarded_at?: string | null
          id?: string
          message_type: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Update: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id?: string
          entity_type?: string
          forwarded_at?: string | null
          id?: string
          message_type?: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "message_delivery_log_ub_campaign_delivery_id_fkey"
            columns: ["campaign_delivery_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaign_deliveries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_ub_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_ub_drip_sequence_id_fkey"
            columns: ["drip_sequence_id"]
            isOneToOne: false
            referencedRelation: "drip_sequences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_ub_drip_step_id_fkey"
            columns: ["drip_step_id"]
            isOneToOne: false
            referencedRelation: "drip_sequence_steps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_ub_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "drip_sequence_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_ub_sent_to_employee_id_fkey"
            columns: ["sent_to_employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_delivery_log_ub_sent_to_employee_id_fkey"
            columns: ["sent_to_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      message_delivery_log_y2026m06: {
        Row: {
          campaign_delivery_id: string | null
          campaign_id: string | null
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          delivery_confirmed: boolean
          delivery_confirmed_at: string | null
          delivery_method: string
          drip_sequence_id: string | null
          drip_step_id: string | null
          employee_forwarded: boolean
          employee_phone: string | null
          enrollment_id: string | null
          entity_id: string
          entity_type: string
          forwarded_at: string | null
          id: string
          message_type: string
          n8n_delivery_status: string | null
          n8n_sent_at: string
          notes: string | null
          sent_to_employee_id: string | null
          wati_message_id: string | null
        }
        Insert: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id: string
          entity_type: string
          forwarded_at?: string | null
          id?: string
          message_type: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Update: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id?: string
          entity_type?: string
          forwarded_at?: string | null
          id?: string
          message_type?: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Relationships: []
      }
      message_delivery_log_y2026m07: {
        Row: {
          campaign_delivery_id: string | null
          campaign_id: string | null
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          delivery_confirmed: boolean
          delivery_confirmed_at: string | null
          delivery_method: string
          drip_sequence_id: string | null
          drip_step_id: string | null
          employee_forwarded: boolean
          employee_phone: string | null
          enrollment_id: string | null
          entity_id: string
          entity_type: string
          forwarded_at: string | null
          id: string
          message_type: string
          n8n_delivery_status: string | null
          n8n_sent_at: string
          notes: string | null
          sent_to_employee_id: string | null
          wati_message_id: string | null
        }
        Insert: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id: string
          entity_type: string
          forwarded_at?: string | null
          id?: string
          message_type: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Update: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id?: string
          entity_type?: string
          forwarded_at?: string | null
          id?: string
          message_type?: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Relationships: []
      }
      message_delivery_log_y2026m08: {
        Row: {
          campaign_delivery_id: string | null
          campaign_id: string | null
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          delivery_confirmed: boolean
          delivery_confirmed_at: string | null
          delivery_method: string
          drip_sequence_id: string | null
          drip_step_id: string | null
          employee_forwarded: boolean
          employee_phone: string | null
          enrollment_id: string | null
          entity_id: string
          entity_type: string
          forwarded_at: string | null
          id: string
          message_type: string
          n8n_delivery_status: string | null
          n8n_sent_at: string
          notes: string | null
          sent_to_employee_id: string | null
          wati_message_id: string | null
        }
        Insert: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id: string
          entity_type: string
          forwarded_at?: string | null
          id?: string
          message_type: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Update: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id?: string
          entity_type?: string
          forwarded_at?: string | null
          id?: string
          message_type?: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Relationships: []
      }
      message_delivery_log_y2026m09: {
        Row: {
          campaign_delivery_id: string | null
          campaign_id: string | null
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          delivery_confirmed: boolean
          delivery_confirmed_at: string | null
          delivery_method: string
          drip_sequence_id: string | null
          drip_step_id: string | null
          employee_forwarded: boolean
          employee_phone: string | null
          enrollment_id: string | null
          entity_id: string
          entity_type: string
          forwarded_at: string | null
          id: string
          message_type: string
          n8n_delivery_status: string | null
          n8n_sent_at: string
          notes: string | null
          sent_to_employee_id: string | null
          wati_message_id: string | null
        }
        Insert: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id: string
          entity_type: string
          forwarded_at?: string | null
          id?: string
          message_type: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Update: {
          campaign_delivery_id?: string | null
          campaign_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          delivery_confirmed?: boolean
          delivery_confirmed_at?: string | null
          delivery_method?: string
          drip_sequence_id?: string | null
          drip_step_id?: string | null
          employee_forwarded?: boolean
          employee_phone?: string | null
          enrollment_id?: string | null
          entity_id?: string
          entity_type?: string
          forwarded_at?: string | null
          id?: string
          message_type?: string
          n8n_delivery_status?: string | null
          n8n_sent_at?: string
          notes?: string | null
          sent_to_employee_id?: string | null
          wati_message_id?: string | null
        }
        Relationships: []
      }
      milestone_photos: {
        Row: {
          created_at: string
          exif_timestamp: string | null
          id: string
          latitude: number | null
          location_distance_m: number | null
          location_verified: boolean | null
          longitude: number | null
          milestone: string
          project_id: string
          storage_path: string
          uploaded_at: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          exif_timestamp?: string | null
          id?: string
          latitude?: number | null
          location_distance_m?: number | null
          location_verified?: boolean | null
          longitude?: number | null
          milestone: string
          project_id: string
          storage_path: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          exif_timestamp?: string | null
          id?: string
          latitude?: number | null
          location_distance_m?: number | null
          location_verified?: boolean | null
          longitude?: number | null
          milestone?: string
          project_id?: string
          storage_path?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "milestone_photos_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "milestone_photos_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      monthly_attendance_summary: {
        Row: {
          absent_days: number
          casual_leave_days: number
          created_at: string
          earned_leave_days: number
          employee_id: string
          half_day_count: number
          id: string
          is_locked: boolean
          late_count: number
          locked_at: string | null
          lop_days: number
          month_year: string
          other_leave_days: number
          paid_days: number
          present_days: number
          sick_leave_days: number
          updated_at: string
          working_days: number
        }
        Insert: {
          absent_days?: number
          casual_leave_days?: number
          created_at?: string
          earned_leave_days?: number
          employee_id: string
          half_day_count?: number
          id?: string
          is_locked?: boolean
          late_count?: number
          locked_at?: string | null
          lop_days?: number
          month_year: string
          other_leave_days?: number
          paid_days?: number
          present_days?: number
          sick_leave_days?: number
          updated_at?: string
          working_days: number
        }
        Update: {
          absent_days?: number
          casual_leave_days?: number
          created_at?: string
          earned_leave_days?: number
          employee_id?: string
          half_day_count?: number
          id?: string
          is_locked?: boolean
          late_count?: number
          locked_at?: string | null
          lop_days?: number
          month_year?: string
          other_leave_days?: number
          paid_days?: number
          present_days?: number
          sick_leave_days?: number
          updated_at?: string
          working_days?: number
        }
        Relationships: [
          {
            foreignKeyName: "monthly_attendance_summary_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "monthly_attendance_summary_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      monthly_performance_reports: {
        Row: {
          actual_kwh_generated: number
          ai_model: string
          ai_narrative: string | null
          ai_tokens_in: number | null
          ai_tokens_out: number | null
          created_at: string
          estimated_savings_inr: number | null
          expected_kwh_pvlib: number | null
          id: string
          project_id: string
          report_month: number
          report_year: number
          sent_at: string | null
          top_generation_date: string | null
          top_generation_kwh: number | null
          variance_pct: number | null
          whatsapp_message_id: string | null
          whatsapp_template: string | null
        }
        Insert: {
          actual_kwh_generated?: number
          ai_model?: string
          ai_narrative?: string | null
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          created_at?: string
          estimated_savings_inr?: number | null
          expected_kwh_pvlib?: number | null
          id?: string
          project_id: string
          report_month: number
          report_year: number
          sent_at?: string | null
          top_generation_date?: string | null
          top_generation_kwh?: number | null
          variance_pct?: number | null
          whatsapp_message_id?: string | null
          whatsapp_template?: string | null
        }
        Update: {
          actual_kwh_generated?: number
          ai_model?: string
          ai_narrative?: string | null
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          created_at?: string
          estimated_savings_inr?: number | null
          expected_kwh_pvlib?: number | null
          id?: string
          project_id?: string
          report_month?: number
          report_year?: number
          sent_at?: string | null
          top_generation_date?: string | null
          top_generation_kwh?: number | null
          variance_pct?: number | null
          whatsapp_message_id?: string | null
          whatsapp_template?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "monthly_performance_reports_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      net_metering_applications: {
        Row: {
          awaiting_client_details: boolean
          awaiting_client_note: string | null
          awaiting_client_since: string | null
          ceig_application_date: string | null
          ceig_approval_date: string | null
          ceig_approval_storage_path: string | null
          ceig_certificate_number: string | null
          ceig_inspection_date: string | null
          ceig_rejection_reason: string | null
          ceig_required: boolean
          ceig_status: string
          created_at: string
          discom_application_date: string | null
          discom_application_number: string | null
          discom_name: string
          discom_status: string
          followup_count: number
          id: string
          last_followup_date: string | null
          managed_by: string | null
          net_meter_installed: boolean
          net_meter_installed_date: string | null
          net_meter_sanction_path: string | null
          net_meter_serial_number: string | null
          next_followup_date: string | null
          notes: string | null
          project_id: string
          updated_at: string
        }
        Insert: {
          awaiting_client_details?: boolean
          awaiting_client_note?: string | null
          awaiting_client_since?: string | null
          ceig_application_date?: string | null
          ceig_approval_date?: string | null
          ceig_approval_storage_path?: string | null
          ceig_certificate_number?: string | null
          ceig_inspection_date?: string | null
          ceig_rejection_reason?: string | null
          ceig_required?: boolean
          ceig_status?: string
          created_at?: string
          discom_application_date?: string | null
          discom_application_number?: string | null
          discom_name?: string
          discom_status?: string
          followup_count?: number
          id?: string
          last_followup_date?: string | null
          managed_by?: string | null
          net_meter_installed?: boolean
          net_meter_installed_date?: string | null
          net_meter_sanction_path?: string | null
          net_meter_serial_number?: string | null
          next_followup_date?: string | null
          notes?: string | null
          project_id: string
          updated_at?: string
        }
        Update: {
          awaiting_client_details?: boolean
          awaiting_client_note?: string | null
          awaiting_client_since?: string | null
          ceig_application_date?: string | null
          ceig_approval_date?: string | null
          ceig_approval_storage_path?: string | null
          ceig_certificate_number?: string | null
          ceig_inspection_date?: string | null
          ceig_rejection_reason?: string | null
          ceig_required?: boolean
          ceig_status?: string
          created_at?: string
          discom_application_date?: string | null
          discom_application_number?: string | null
          discom_name?: string
          discom_status?: string
          followup_count?: number
          id?: string
          last_followup_date?: string | null
          managed_by?: string | null
          net_meter_installed?: boolean
          net_meter_installed_date?: string | null
          net_meter_sanction_path?: string | null
          net_meter_serial_number?: string | null
          next_followup_date?: string | null
          notes?: string | null
          project_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "net_metering_applications_managed_by_fkey"
            columns: ["managed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "net_metering_applications_managed_by_fkey"
            columns: ["managed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "net_metering_applications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          is_read: boolean
          notification_type: string
          read_at: string | null
          recipient_employee_id: string
          title: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          is_read?: boolean
          notification_type: string
          read_at?: string | null
          recipient_employee_id: string
          title: string
        }
        Update: {
          body?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          is_read?: boolean
          notification_type?: string
          read_at?: string | null
          recipient_employee_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_recipient_employee_id_fkey"
            columns: ["recipient_employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_recipient_employee_id_fkey"
            columns: ["recipient_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      om_contracts: {
        Row: {
          amc_category: string | null
          amc_duration_months: number | null
          annual_value: number
          auto_renewal: boolean
          contract_number: string
          contract_storage_path: string | null
          contract_type: string
          created_at: string
          created_by: string
          customer_profile_id: string | null
          emergency_callouts_included: number
          end_date: string
          id: string
          notes: string | null
          project_id: string
          renewal_reminder_days: number
          repricing_recommended: boolean
          signed_at: string | null
          signed_by_customer: boolean
          start_date: string
          status: Database["public"]["Enums"]["om_contract_status"]
          updated_at: string
          updated_by: string | null
          visits_included: number
        }
        Insert: {
          amc_category?: string | null
          amc_duration_months?: number | null
          annual_value?: number
          auto_renewal?: boolean
          contract_number?: string
          contract_storage_path?: string | null
          contract_type: string
          created_at?: string
          created_by: string
          customer_profile_id?: string | null
          emergency_callouts_included?: number
          end_date: string
          id?: string
          notes?: string | null
          project_id: string
          renewal_reminder_days?: number
          repricing_recommended?: boolean
          signed_at?: string | null
          signed_by_customer?: boolean
          start_date: string
          status?: Database["public"]["Enums"]["om_contract_status"]
          updated_at?: string
          updated_by?: string | null
          visits_included?: number
        }
        Update: {
          amc_category?: string | null
          amc_duration_months?: number | null
          annual_value?: number
          auto_renewal?: boolean
          contract_number?: string
          contract_storage_path?: string | null
          contract_type?: string
          created_at?: string
          created_by?: string
          customer_profile_id?: string | null
          emergency_callouts_included?: number
          end_date?: string
          id?: string
          notes?: string | null
          project_id?: string
          renewal_reminder_days?: number
          repricing_recommended?: boolean
          signed_at?: string | null
          signed_by_customer?: boolean
          start_date?: string
          status?: Database["public"]["Enums"]["om_contract_status"]
          updated_at?: string
          updated_by?: string | null
          visits_included?: number
        }
        Relationships: [
          {
            foreignKeyName: "om_contracts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_contracts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_contracts_customer_profile_id_fkey"
            columns: ["customer_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_contracts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_contracts_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      om_pricing_rules: {
        Row: {
          base_cost: number
          created_at: string
          customer_charge: number
          effective_from: string
          id: string
          is_active: boolean
          segment: Database["public"]["Enums"]["customer_segment"]
          system_size_max_kwp: number | null
          system_size_min_kwp: number
          technician_count: number
          travel_allowance: number
          updated_at: string
          visit_type: string
        }
        Insert: {
          base_cost: number
          created_at?: string
          customer_charge: number
          effective_from?: string
          id?: string
          is_active?: boolean
          segment: Database["public"]["Enums"]["customer_segment"]
          system_size_max_kwp?: number | null
          system_size_min_kwp?: number
          technician_count?: number
          travel_allowance?: number
          updated_at?: string
          visit_type: string
        }
        Update: {
          base_cost?: number
          created_at?: string
          customer_charge?: number
          effective_from?: string
          id?: string
          is_active?: boolean
          segment?: Database["public"]["Enums"]["customer_segment"]
          system_size_max_kwp?: number | null
          system_size_min_kwp?: number
          technician_count?: number
          travel_allowance?: number
          updated_at?: string
          visit_type?: string
        }
        Relationships: []
      }
      om_profitability: {
        Row: {
          additional_revenue: number
          contract_id: string
          contract_value: number
          created_at: string
          gross_margin_pct: number
          gross_profit: number
          id: string
          last_computed_at: string
          parts_cost_total: number
          total_cost: number
          total_revenue: number
          travel_cost_total: number
          updated_at: string
          visit_cost_total: number
          visits_completed: number
          visits_scheduled: number
          year_number: number
        }
        Insert: {
          additional_revenue?: number
          contract_id: string
          contract_value?: number
          created_at?: string
          gross_margin_pct?: number
          gross_profit?: number
          id?: string
          last_computed_at?: string
          parts_cost_total?: number
          total_cost?: number
          total_revenue?: number
          travel_cost_total?: number
          updated_at?: string
          visit_cost_total?: number
          visits_completed?: number
          visits_scheduled?: number
          year_number: number
        }
        Update: {
          additional_revenue?: number
          contract_id?: string
          contract_value?: number
          created_at?: string
          gross_margin_pct?: number
          gross_profit?: number
          id?: string
          last_computed_at?: string
          parts_cost_total?: number
          total_cost?: number
          total_revenue?: number
          travel_cost_total?: number
          updated_at?: string
          visit_cost_total?: number
          visits_completed?: number
          visits_scheduled?: number
          year_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "om_profitability_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "om_contracts"
            referencedColumns: ["id"]
          }
        ]
      }
      om_service_tickets: {
        Row: {
          assigned_to: string | null
          attachment_names: string[]
          attachment_paths: string[]
          auto_created_ir_test: boolean
          closed_at: string | null
          closes_automation_pause: boolean
          contract_id: string | null
          created_at: string
          description: string
          id: string
          is_warranty_claim: boolean
          issue_type: string
          parts_cost: number
          parts_covered_by_warranty: boolean
          parts_used: boolean
          project_id: string | null
          project_name_custom: string | null
          raised_by_customer: string | null
          raised_by_employee: string | null
          recurring_fault: boolean
          resolution_notes: string | null
          resolution_visit_id: string | null
          resolved_at: string | null
          resolved_by: string | null
          service_amount: number | null
          severity: string
          sla_breached: boolean
          sla_breached_at: string | null
          sla_deadline: string | null
          sla_hours: number
          status: Database["public"]["Enums"]["ticket_status"]
          ticket_number: string
          title: string
          updated_at: string
          visit_report_id: string | null
          warranty_claim_number: string | null
        }
        Insert: {
          assigned_to?: string | null
          attachment_names?: string[]
          attachment_paths?: string[]
          auto_created_ir_test?: boolean
          closed_at?: string | null
          closes_automation_pause?: boolean
          contract_id?: string | null
          created_at?: string
          description: string
          id?: string
          is_warranty_claim?: boolean
          issue_type: string
          parts_cost?: number
          parts_covered_by_warranty?: boolean
          parts_used?: boolean
          project_id?: string | null
          project_name_custom?: string | null
          raised_by_customer?: string | null
          raised_by_employee?: string | null
          recurring_fault?: boolean
          resolution_notes?: string | null
          resolution_visit_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          service_amount?: number | null
          severity?: string
          sla_breached?: boolean
          sla_breached_at?: string | null
          sla_deadline?: string | null
          sla_hours?: number
          status?: Database["public"]["Enums"]["ticket_status"]
          ticket_number?: string
          title: string
          updated_at?: string
          visit_report_id?: string | null
          warranty_claim_number?: string | null
        }
        Update: {
          assigned_to?: string | null
          attachment_names?: string[]
          attachment_paths?: string[]
          auto_created_ir_test?: boolean
          closed_at?: string | null
          closes_automation_pause?: boolean
          contract_id?: string | null
          created_at?: string
          description?: string
          id?: string
          is_warranty_claim?: boolean
          issue_type?: string
          parts_cost?: number
          parts_covered_by_warranty?: boolean
          parts_used?: boolean
          project_id?: string | null
          project_name_custom?: string | null
          raised_by_customer?: string | null
          raised_by_employee?: string | null
          recurring_fault?: boolean
          resolution_notes?: string | null
          resolution_visit_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          service_amount?: number | null
          severity?: string
          sla_breached?: boolean
          sla_breached_at?: string | null
          sla_deadline?: string | null
          sla_hours?: number
          status?: Database["public"]["Enums"]["ticket_status"]
          ticket_number?: string
          title?: string
          updated_at?: string
          visit_report_id?: string | null
          warranty_claim_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "om_service_tickets_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "om_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_raised_by_customer_fkey"
            columns: ["raised_by_customer"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_raised_by_employee_fkey"
            columns: ["raised_by_employee"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_raised_by_employee_fkey"
            columns: ["raised_by_employee"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_resolution_visit_id_fkey"
            columns: ["resolution_visit_id"]
            isOneToOne: false
            referencedRelation: "om_visit_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_service_tickets_visit_report_id_fkey"
            columns: ["visit_report_id"]
            isOneToOne: false
            referencedRelation: "om_visit_reports"
            referencedColumns: ["id"]
          }
        ]
      }
      om_ticket_events: {
        Row: {
          attachment_name: string | null
          attachment_path: string | null
          body: string
          created_at: string
          created_by: string | null
          entry_type: string
          id: string
          ticket_id: string
        }
        Insert: {
          attachment_name?: string | null
          attachment_path?: string | null
          body: string
          created_at?: string
          created_by?: string | null
          entry_type: string
          id?: string
          ticket_id: string
        }
        Update: {
          attachment_name?: string | null
          attachment_path?: string | null
          body?: string
          created_at?: string
          created_by?: string | null
          entry_type?: string
          id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "om_ticket_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_ticket_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_ticket_events_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "om_service_tickets"
            referencedColumns: ["id"]
          }
          ]
      }
      om_visit_checklist_items: {
        Row: {
          category: string
          checklist_item: string
          created_at: string
          id: string
          notes: string | null
          result: string
          visit_report_id: string
        }
        Insert: {
          category: string
          checklist_item: string
          created_at?: string
          id?: string
          notes?: string | null
          result: string
          visit_report_id: string
        }
        Update: {
          category?: string
          checklist_item?: string
          created_at?: string
          id?: string
          notes?: string | null
          result?: string
          visit_report_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "om_visit_checklist_items_visit_report_id_fkey"
            columns: ["visit_report_id"]
            isOneToOne: false
            referencedRelation: "om_visit_reports"
            referencedColumns: ["id"]
          }
        ]
      }
      om_visit_corrections: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          contract_id: string | null
          corrected_value: string
          correction_reason: string
          created_at: string
          field_corrected: string
          id: string
          original_report_id: string
          original_value: string
          project_id: string
          rejected_reason: string | null
          requested_by: string
          status: string
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          contract_id?: string | null
          corrected_value: string
          correction_reason: string
          created_at?: string
          field_corrected: string
          id?: string
          original_report_id: string
          original_value: string
          project_id: string
          rejected_reason?: string | null
          requested_by: string
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          contract_id?: string | null
          corrected_value?: string
          correction_reason?: string
          created_at?: string
          field_corrected?: string
          id?: string
          original_report_id?: string
          original_value?: string
          project_id?: string
          rejected_reason?: string | null
          requested_by?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "om_visit_corrections_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_corrections_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_corrections_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "om_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_corrections_original_report_id_fkey"
            columns: ["original_report_id"]
            isOneToOne: false
            referencedRelation: "om_visit_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_corrections_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_corrections_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_corrections_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      om_visit_events: {
        Row: {
          attachment_name: string | null
          attachment_path: string | null
          body: string
          created_at: string
          created_by: string | null
          entry_type: string
          id: string
          visit_id: string
        }
        Insert: {
          attachment_name?: string | null
          attachment_path?: string | null
          body: string
          created_at?: string
          created_by?: string | null
          entry_type: string
          id?: string
          visit_id: string
        }
        Update: {
          attachment_name?: string | null
          attachment_path?: string | null
          body?: string
          created_at?: string
          created_by?: string | null
          entry_type?: string
          id?: string
          visit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "om_visit_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_events_visit_id_fkey"
            columns: ["visit_id"]
            isOneToOne: false
            referencedRelation: "om_visit_schedules"
            referencedColumns: ["id"]
          }
        ]
      }
      om_visit_reports: {
        Row: {
          ac_voltage_v: number | null
          ai_narrative: string | null
          ai_narrative_generated_at: string | null
          contract_id: string
          created_at: string
          created_on_device_at: string
          current_generation_kw: number | null
          customer_present: boolean
          customer_satisfaction: string | null
          customer_signature_obtained: boolean
          customer_signature_path: string | null
          dc_voltage_v: number | null
          duration_minutes: number | null
          earthing_checked: boolean
          has_correction: boolean
          id: string
          inverter_checked: boolean
          ir_test_result_mohm: number | null
          is_locked: boolean
          issue_summary: string | null
          issues_found: boolean
          locked_at: string | null
          meter_reading_kwh: number | null
          observations: string | null
          panels_cleaned: boolean
          panels_inspected: boolean
          parts_cost: number
          parts_replaced: boolean
          parts_summary: string | null
          project_id: string
          report_pdf_path: string | null
          schedule_id: string
          structure_checked: boolean
          submitted_by: string
          sync_status: string
          system_condition: string
          updated_at: string
          visit_date: string
          visit_end_time: string | null
          visit_start_time: string | null
          wiring_checked: boolean
        }
        Insert: {
          ac_voltage_v?: number | null
          ai_narrative?: string | null
          ai_narrative_generated_at?: string | null
          contract_id: string
          created_at?: string
          created_on_device_at?: string
          current_generation_kw?: number | null
          customer_present?: boolean
          customer_satisfaction?: string | null
          customer_signature_obtained?: boolean
          customer_signature_path?: string | null
          dc_voltage_v?: number | null
          duration_minutes?: number | null
          earthing_checked?: boolean
          has_correction?: boolean
          id?: string
          inverter_checked?: boolean
          ir_test_result_mohm?: number | null
          is_locked?: boolean
          issue_summary?: string | null
          issues_found?: boolean
          locked_at?: string | null
          meter_reading_kwh?: number | null
          observations?: string | null
          panels_cleaned?: boolean
          panels_inspected?: boolean
          parts_cost?: number
          parts_replaced?: boolean
          parts_summary?: string | null
          project_id: string
          report_pdf_path?: string | null
          schedule_id: string
          structure_checked?: boolean
          submitted_by: string
          sync_status?: string
          system_condition: string
          updated_at?: string
          visit_date: string
          visit_end_time?: string | null
          visit_start_time?: string | null
          wiring_checked?: boolean
        }
        Update: {
          ac_voltage_v?: number | null
          ai_narrative?: string | null
          ai_narrative_generated_at?: string | null
          contract_id?: string
          created_at?: string
          created_on_device_at?: string
          current_generation_kw?: number | null
          customer_present?: boolean
          customer_satisfaction?: string | null
          customer_signature_obtained?: boolean
          customer_signature_path?: string | null
          dc_voltage_v?: number | null
          duration_minutes?: number | null
          earthing_checked?: boolean
          has_correction?: boolean
          id?: string
          inverter_checked?: boolean
          ir_test_result_mohm?: number | null
          is_locked?: boolean
          issue_summary?: string | null
          issues_found?: boolean
          locked_at?: string | null
          meter_reading_kwh?: number | null
          observations?: string | null
          panels_cleaned?: boolean
          panels_inspected?: boolean
          parts_cost?: number
          parts_replaced?: boolean
          parts_summary?: string | null
          project_id?: string
          report_pdf_path?: string | null
          schedule_id?: string
          structure_checked?: boolean
          submitted_by?: string
          sync_status?: string
          system_condition?: string
          updated_at?: string
          visit_date?: string
          visit_end_time?: string | null
          visit_start_time?: string | null
          wiring_checked?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "om_visit_reports_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "om_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_reports_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_reports_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "om_visit_schedules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_reports_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_reports_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      om_visit_schedules: {
        Row: {
          assigned_to: string | null
          backup_technician_id: string | null
          completed_at: string | null
          completed_by: string | null
          contract_id: string
          created_at: string
          customer_feedback: string | null
          id: string
          issues_identified: string | null
          notes: string | null
          project_id: string
          report_file_paths: string[] | null
          reschedule_count: number
          reschedule_reason: string | null
          rescheduled_from: string | null
          resolution_details: string | null
          scheduled_date: string
          scheduled_time_slot: string | null
          status: string
          updated_at: string
          visit_number: number
          visit_report_id: string | null
          visit_type: string
          work_done: string | null
        }
        Insert: {
          assigned_to?: string | null
          backup_technician_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          contract_id: string
          created_at?: string
          customer_feedback?: string | null
          id?: string
          issues_identified?: string | null
          notes?: string | null
          project_id: string
          report_file_paths?: string[] | null
          reschedule_count?: number
          reschedule_reason?: string | null
          rescheduled_from?: string | null
          resolution_details?: string | null
          scheduled_date: string
          scheduled_time_slot?: string | null
          status?: string
          updated_at?: string
          visit_number: number
          visit_report_id?: string | null
          visit_type: string
          work_done?: string | null
        }
        Update: {
          assigned_to?: string | null
          backup_technician_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          contract_id?: string
          created_at?: string
          customer_feedback?: string | null
          id?: string
          issues_identified?: string | null
          notes?: string | null
          project_id?: string
          report_file_paths?: string[] | null
          reschedule_count?: number
          reschedule_reason?: string | null
          rescheduled_from?: string | null
          resolution_details?: string | null
          scheduled_date?: string
          scheduled_time_slot?: string | null
          status?: string
          updated_at?: string
          visit_number?: number
          visit_report_id?: string | null
          visit_type?: string
          work_done?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_visit_report"
            columns: ["visit_report_id"]
            isOneToOne: false
            referencedRelation: "om_visit_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_schedules_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_schedules_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_schedules_backup_technician_id_fkey"
            columns: ["backup_technician_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_schedules_backup_technician_id_fkey"
            columns: ["backup_technician_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_schedules_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_schedules_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_schedules_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "om_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "om_visit_schedules_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      onboarding_progress: {
        Row: {
          completed_at: string | null
          completion_pct: number
          employee_id: string
          id: string
          modules_completed: number
          modules_passed: number
          modules_total: number
          onboarding_track: string
          started_at: string
          updated_at: string
        }
        Insert: {
          completed_at?: string | null
          completion_pct?: number
          employee_id: string
          id?: string
          modules_completed?: number
          modules_passed?: number
          modules_total?: number
          onboarding_track: string
          started_at?: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          completion_pct?: number
          employee_id?: string
          id?: string
          modules_completed?: number
          modules_passed?: number
          modules_total?: number
          onboarding_track?: string
          started_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_progress_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      onboarding_track_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          completed_at: string | null
          completion_pct: number
          created_at: string
          current_module_id: string | null
          deployment_cleared: boolean
          deployment_cleared_at: string | null
          employee_id: string
          id: string
          is_complete: boolean
          modules_completed: number
          modules_total: number
          started_at: string | null
          track_id: string
          updated_at: string
        }
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          completed_at?: string | null
          completion_pct?: number
          created_at?: string
          current_module_id?: string | null
          deployment_cleared?: boolean
          deployment_cleared_at?: string | null
          employee_id: string
          id?: string
          is_complete?: boolean
          modules_completed?: number
          modules_total?: number
          started_at?: string | null
          track_id: string
          updated_at?: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          completed_at?: string | null
          completion_pct?: number
          created_at?: string
          current_module_id?: string | null
          deployment_cleared?: boolean
          deployment_cleared_at?: string | null
          employee_id?: string
          id?: string
          is_complete?: boolean
          modules_completed?: number
          modules_total?: number
          started_at?: string | null
          track_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_track_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_track_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_track_assignments_current_module_id_fkey"
            columns: ["current_module_id"]
            isOneToOne: false
            referencedRelation: "training_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_track_assignments_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_track_assignments_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_track_assignments_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "onboarding_tracks"
            referencedColumns: ["id"]
          }
        ]
      }
      onboarding_tracks: {
        Row: {
          blocks_deployment: boolean
          created_at: string
          description: string | null
          estimated_days: number | null
          id: string
          is_active: boolean
          module_sequence: string[]
          target_roles: Database["public"]["Enums"]["app_role"][]
          track_name: string
          updated_at: string
        }
        Insert: {
          blocks_deployment?: boolean
          created_at?: string
          description?: string | null
          estimated_days?: number | null
          id?: string
          is_active?: boolean
          module_sequence?: string[]
          target_roles?: Database["public"]["Enums"]["app_role"][]
          track_name: string
          updated_at?: string
        }
        Update: {
          blocks_deployment?: boolean
          created_at?: string
          description?: string | null
          estimated_days?: number | null
          id?: string
          is_active?: boolean
          module_sequence?: string[]
          target_roles?: Database["public"]["Enums"]["app_role"][]
          track_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      payment_receipts: {
        Row: {
          amount: number
          created_at: string
          generated_by: string
          id: string
          payment_date: string
          payment_id: string
          payment_method: string
          pdf_storage_path: string
          project_id: string
          receipt_number: string
          sent_at: string | null
          sent_to_customer: boolean
          sent_via: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          generated_by: string
          id?: string
          payment_date: string
          payment_id: string
          payment_method: string
          pdf_storage_path: string
          project_id: string
          receipt_number: string
          sent_at?: string | null
          sent_to_customer?: boolean
          sent_via?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          generated_by?: string
          id?: string
          payment_date?: string
          payment_id?: string
          payment_method?: string
          pdf_storage_path?: string
          project_id?: string
          receipt_number?: string
          sent_at?: string | null
          sent_to_customer?: boolean
          sent_via?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_receipts_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_receipts_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_receipts_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: true
            referencedRelation: "customer_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_receipts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      payroll_export_files: {
        Row: {
          created_at: string
          csv_storage_path: string
          employee_count: number
          generated_at: string
          generated_by: string
          id: string
          month_year: string
          notes: string | null
          pdf_storage_path: string | null
          total_esic: number
          total_gross: number
          total_net: number
          total_pf: number
          total_pt: number
          uploaded_at: string | null
          uploaded_by: string | null
          uploaded_to_zoho: boolean
        }
        Insert: {
          created_at?: string
          csv_storage_path: string
          employee_count: number
          generated_at?: string
          generated_by: string
          id?: string
          month_year: string
          notes?: string | null
          pdf_storage_path?: string | null
          total_esic: number
          total_gross: number
          total_net: number
          total_pf: number
          total_pt: number
          uploaded_at?: string | null
          uploaded_by?: string | null
          uploaded_to_zoho?: boolean
        }
        Update: {
          created_at?: string
          csv_storage_path?: string
          employee_count?: number
          generated_at?: string
          generated_by?: string
          id?: string
          month_year?: string
          notes?: string | null
          pdf_storage_path?: string | null
          total_esic?: number
          total_gross?: number
          total_net?: number
          total_pf?: number
          total_pt?: number
          uploaded_at?: string | null
          uploaded_by?: string | null
          uploaded_to_zoho?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "payroll_export_files_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_export_files_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_export_files_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_export_files_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      payroll_monthly_inputs: {
        Row: {
          attendance_summary_id: string
          created_at: string
          employee_id: string
          entered_by: string | null
          esic_employee_this_month: number
          gross_this_month: number
          id: string
          is_locked: boolean
          locked_at: string | null
          lop_days: number
          month_year: string
          net_this_month: number
          one_time_addition_note: string | null
          one_time_additions: number
          one_time_deduction_note: string | null
          one_time_deductions: number
          paid_days: number
          pf_employee_this_month: number
          professional_tax_this_month: number
          remarks: string | null
          updated_at: string
          variable_pay_actual: number
        }
        Insert: {
          attendance_summary_id: string
          created_at?: string
          employee_id: string
          entered_by?: string | null
          esic_employee_this_month?: number
          gross_this_month?: number
          id?: string
          is_locked?: boolean
          locked_at?: string | null
          lop_days?: number
          month_year: string
          net_this_month?: number
          one_time_addition_note?: string | null
          one_time_additions?: number
          one_time_deduction_note?: string | null
          one_time_deductions?: number
          paid_days: number
          pf_employee_this_month?: number
          professional_tax_this_month?: number
          remarks?: string | null
          updated_at?: string
          variable_pay_actual?: number
        }
        Update: {
          attendance_summary_id?: string
          created_at?: string
          employee_id?: string
          entered_by?: string | null
          esic_employee_this_month?: number
          gross_this_month?: number
          id?: string
          is_locked?: boolean
          locked_at?: string | null
          lop_days?: number
          month_year?: string
          net_this_month?: number
          one_time_addition_note?: string | null
          one_time_additions?: number
          one_time_deduction_note?: string | null
          one_time_deductions?: number
          paid_days?: number
          pf_employee_this_month?: number
          professional_tax_this_month?: number
          remarks?: string | null
          updated_at?: string
          variable_pay_actual?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_monthly_inputs_attendance_summary_id_fkey"
            columns: ["attendance_summary_id"]
            isOneToOne: false
            referencedRelation: "monthly_attendance_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_monthly_inputs_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_monthly_inputs_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_monthly_inputs_entered_by_fkey"
            columns: ["entered_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_monthly_inputs_entered_by_fkey"
            columns: ["entered_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      pending_bom_imports: {
        Row: {
          created_at: string
          created_by: string | null
          header: Json
          id: string
          import_batch_id: string
          import_error: string | null
          imported_at: string | null
          imported_boi_id: string | null
          imported_project_id: string | null
          line_count: number
          match_candidates: Json
          match_confidence: string
          match_score: number
          matched_project_id: string | null
          normalized_name: string
          parsed_lines: Json
          project_name: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          sheet_name: string
          source_file_name: string
          status_review: string
          summary: Json
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          header?: Json
          id?: string
          import_batch_id: string
          import_error?: string | null
          imported_at?: string | null
          imported_boi_id?: string | null
          imported_project_id?: string | null
          line_count?: number
          match_candidates?: Json
          match_confidence?: string
          match_score?: number
          matched_project_id?: string | null
          normalized_name: string
          parsed_lines?: Json
          project_name: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sheet_name: string
          source_file_name: string
          status_review?: string
          summary?: Json
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          header?: Json
          id?: string
          import_batch_id?: string
          import_error?: string | null
          imported_at?: string | null
          imported_boi_id?: string | null
          imported_project_id?: string | null
          line_count?: number
          match_candidates?: Json
          match_confidence?: string
          match_score?: number
          matched_project_id?: string | null
          normalized_name?: string
          parsed_lines?: Json
          project_name?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sheet_name?: string
          source_file_name?: string
          status_review?: string
          summary?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pending_bom_imports_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_bom_imports_imported_boi_id_fkey"
            columns: ["imported_boi_id"]
            isOneToOne: false
            referencedRelation: "project_bois"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_bom_imports_imported_project_id_fkey"
            columns: ["imported_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_bom_imports_matched_project_id_fkey"
            columns: ["matched_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_bom_imports_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      pending_project_imports: {
        Row: {
          acdb_sn: string | null
          actual_cost: number | null
          address_line1: string | null
          address_line2: string | null
          amc_type: string | null
          amc_visits: Json | null
          cable_make: string | null
          category: string | null
          city: string | null
          commissioning_date: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          create_amc_contract: boolean
          created_at: string
          created_by: string | null
          datalogger_mac: string | null
          datalogger_pk: string | null
          dcdb_sn: string | null
          folder_link: string | null
          google_maps_url: string | null
          id: string
          import_error: string | null
          imported_at: string | null
          imported_project_id: string | null
          industry: string | null
          internet_type: string | null
          inverter_capacity_kw: number | null
          inverter_make: string | null
          inverter_model: string | null
          inverter_power_module_sn: string | null
          inverter_qty: number | null
          inverter_serial_number: string | null
          is_multi_inverter_parent: boolean
          jio_backup_sim: string | null
          jio_password_encrypted: string | null
          jio_primary_sim: string | null
          la_scope: string | null
          lifetime_kwh: number | null
          local_admin_password_encrypted: string | null
          local_admin_user: string | null
          local_login_ip: string | null
          local_user: string | null
          local_user_password_encrypted: string | null
          match_confidence: string
          match_score: number
          matched_customer_name: string | null
          matched_project_id: string | null
          mounting_type: string | null
          net_meter: string | null
          normalized_name: string
          panel_make: string | null
          panel_model: string | null
          panel_qty: number | null
          panel_wattage: number | null
          parent_import_id: string | null
          pincode: string | null
          portal_brand: string | null
          portal_password_encrypted: string | null
          portal_url: string | null
          portal_username: string | null
          profit_inr: number | null
          project_cost: number | null
          project_name: string
          rejection_reason: string | null
          remarks: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          rooftop_sqft: number | null
          source_sheets: Json
          source_status: string | null
          source_year: number | null
          state: string | null
          status_review: string
          system_size_kwp: number | null
          system_type: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          acdb_sn?: string | null
          actual_cost?: number | null
          address_line1?: string | null
          address_line2?: string | null
          amc_type?: string | null
          amc_visits?: Json | null
          cable_make?: string | null
          category?: string | null
          city?: string | null
          commissioning_date?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          create_amc_contract?: boolean
          created_at?: string
          created_by?: string | null
          datalogger_mac?: string | null
          datalogger_pk?: string | null
          dcdb_sn?: string | null
          folder_link?: string | null
          google_maps_url?: string | null
          id?: string
          import_error?: string | null
          imported_at?: string | null
          imported_project_id?: string | null
          industry?: string | null
          internet_type?: string | null
          inverter_capacity_kw?: number | null
          inverter_make?: string | null
          inverter_model?: string | null
          inverter_power_module_sn?: string | null
          inverter_qty?: number | null
          inverter_serial_number?: string | null
          is_multi_inverter_parent?: boolean
          jio_backup_sim?: string | null
          jio_password_encrypted?: string | null
          jio_primary_sim?: string | null
          la_scope?: string | null
          lifetime_kwh?: number | null
          local_admin_password_encrypted?: string | null
          local_admin_user?: string | null
          local_login_ip?: string | null
          local_user?: string | null
          local_user_password_encrypted?: string | null
          match_confidence?: string
          match_score?: number
          matched_customer_name?: string | null
          matched_project_id?: string | null
          mounting_type?: string | null
          net_meter?: string | null
          normalized_name: string
          panel_make?: string | null
          panel_model?: string | null
          panel_qty?: number | null
          panel_wattage?: number | null
          parent_import_id?: string | null
          pincode?: string | null
          portal_brand?: string | null
          portal_password_encrypted?: string | null
          portal_url?: string | null
          portal_username?: string | null
          profit_inr?: number | null
          project_cost?: number | null
          project_name: string
          rejection_reason?: string | null
          remarks?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          rooftop_sqft?: number | null
          source_sheets?: Json
          source_status?: string | null
          source_year?: number | null
          state?: string | null
          status_review?: string
          system_size_kwp?: number | null
          system_type?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          acdb_sn?: string | null
          actual_cost?: number | null
          address_line1?: string | null
          address_line2?: string | null
          amc_type?: string | null
          amc_visits?: Json | null
          cable_make?: string | null
          category?: string | null
          city?: string | null
          commissioning_date?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          create_amc_contract?: boolean
          created_at?: string
          created_by?: string | null
          datalogger_mac?: string | null
          datalogger_pk?: string | null
          dcdb_sn?: string | null
          folder_link?: string | null
          google_maps_url?: string | null
          id?: string
          import_error?: string | null
          imported_at?: string | null
          imported_project_id?: string | null
          industry?: string | null
          internet_type?: string | null
          inverter_capacity_kw?: number | null
          inverter_make?: string | null
          inverter_model?: string | null
          inverter_power_module_sn?: string | null
          inverter_qty?: number | null
          inverter_serial_number?: string | null
          is_multi_inverter_parent?: boolean
          jio_backup_sim?: string | null
          jio_password_encrypted?: string | null
          jio_primary_sim?: string | null
          la_scope?: string | null
          lifetime_kwh?: number | null
          local_admin_password_encrypted?: string | null
          local_admin_user?: string | null
          local_login_ip?: string | null
          local_user?: string | null
          local_user_password_encrypted?: string | null
          match_confidence?: string
          match_score?: number
          matched_customer_name?: string | null
          matched_project_id?: string | null
          mounting_type?: string | null
          net_meter?: string | null
          normalized_name?: string
          panel_make?: string | null
          panel_model?: string | null
          panel_qty?: number | null
          panel_wattage?: number | null
          parent_import_id?: string | null
          pincode?: string | null
          portal_brand?: string | null
          portal_password_encrypted?: string | null
          portal_url?: string | null
          portal_username?: string | null
          profit_inr?: number | null
          project_cost?: number | null
          project_name?: string
          rejection_reason?: string | null
          remarks?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          rooftop_sqft?: number | null
          source_sheets?: Json
          source_status?: string | null
          source_year?: number | null
          state?: string | null
          status_review?: string
          system_size_kwp?: number | null
          system_type?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pending_project_imports_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_project_imports_imported_project_id_fkey"
            columns: ["imported_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_project_imports_matched_project_id_fkey"
            columns: ["matched_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_project_imports_parent_import_id_fkey"
            columns: ["parent_import_id"]
            isOneToOne: false
            referencedRelation: "pending_project_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_project_imports_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pending_project_imports_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      photo_gate_verifications: {
        Row: {
          completion_component_id: string | null
          created_at: string
          id: string
          project_id: string
          rejection_reason: string | null
          site_photo_id: string
          verification_result: string
          verified_at: string
          verified_by: string
        }
        Insert: {
          completion_component_id?: string | null
          created_at?: string
          id?: string
          project_id: string
          rejection_reason?: string | null
          site_photo_id: string
          verification_result: string
          verified_at?: string
          verified_by: string
        }
        Update: {
          completion_component_id?: string | null
          created_at?: string
          id?: string
          project_id?: string
          rejection_reason?: string | null
          site_photo_id?: string
          verification_result?: string
          verified_at?: string
          verified_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "photo_gate_verifications_completion_component_id_fkey"
            columns: ["completion_component_id"]
            isOneToOne: false
            referencedRelation: "project_completion_components"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_gate_verifications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_gate_verifications_site_photo_id_fkey"
            columns: ["site_photo_id"]
            isOneToOne: false
            referencedRelation: "site_photos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_gate_verifications_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_gate_verifications_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      photo_tags: {
        Row: {
          ai_model: string | null
          building_type: string | null
          caption: string | null
          confidence_score: number | null
          content_type: string
          created_at: string | null
          estimated_panel_count: number | null
          id: string
          panel_orientation: string | null
          photo_quality: string | null
          roof_type: string | null
          segment: string | null
          site_photo_id: string
          structure_type: string | null
        }
        Insert: {
          ai_model?: string | null
          building_type?: string | null
          caption?: string | null
          confidence_score?: number | null
          content_type: string
          created_at?: string | null
          estimated_panel_count?: number | null
          id?: string
          panel_orientation?: string | null
          photo_quality?: string | null
          roof_type?: string | null
          segment?: string | null
          site_photo_id: string
          structure_type?: string | null
        }
        Update: {
          ai_model?: string | null
          building_type?: string | null
          caption?: string | null
          confidence_score?: number | null
          content_type?: string
          created_at?: string | null
          estimated_panel_count?: number | null
          id?: string
          panel_orientation?: string | null
          photo_quality?: string | null
          roof_type?: string | null
          segment?: string | null
          site_photo_id?: string
          structure_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "photo_tags_site_photo_id_fkey"
            columns: ["site_photo_id"]
            isOneToOne: false
            referencedRelation: "site_photos"
            referencedColumns: ["id"]
          }
        ]
      }
      plant_anomaly_log: {
        Row: {
          actual_kwh: number | null
          ai_model: string | null
          ai_narrative: string | null
          ai_suggested_action: string | null
          ai_suggested_cause: string | null
          ai_tokens_used: number | null
          anomaly_type: string
          consecutive_days: number
          created_at: string
          detected_for_date: string
          deviation_pct: number | null
          expected_kwh: number | null
          id: string
          notified_at: string | null
          project_id: string
          resolution_notes: string | null
          resolved_at: string | null
          ticket_id: string | null
        }
        Insert: {
          actual_kwh?: number | null
          ai_model?: string | null
          ai_narrative?: string | null
          ai_suggested_action?: string | null
          ai_suggested_cause?: string | null
          ai_tokens_used?: number | null
          anomaly_type: string
          consecutive_days?: number
          created_at?: string
          detected_for_date: string
          deviation_pct?: number | null
          expected_kwh?: number | null
          id?: string
          notified_at?: string | null
          project_id: string
          resolution_notes?: string | null
          resolved_at?: string | null
          ticket_id?: string | null
        }
        Update: {
          actual_kwh?: number | null
          ai_model?: string | null
          ai_narrative?: string | null
          ai_suggested_action?: string | null
          ai_suggested_cause?: string | null
          ai_tokens_used?: number | null
          anomaly_type?: string
          consecutive_days?: number
          created_at?: string
          detected_for_date?: string
          deviation_pct?: number | null
          expected_kwh?: number | null
          id?: string
          notified_at?: string | null
          project_id?: string
          resolution_notes?: string | null
          resolved_at?: string | null
          ticket_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "plant_anomaly_log_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_anomaly_log_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "om_service_tickets"
            referencedColumns: ["id"]
          }
          ]
      }
      plant_daily_summaries: {
        Row: {
          co2_avoided_kg: number | null
          created_at: string
          data_available_hours: number | null
          energy_generated_kwh: number | null
          expected_kwh: number | null
          id: string
          inverter_fault_count: number
          peak_power_kw: number | null
          peak_power_time: string | null
          performance_ratio: number | null
          plant_id: string
          summary_date: string
        }
        Insert: {
          co2_avoided_kg?: number | null
          created_at?: string
          data_available_hours?: number | null
          energy_generated_kwh?: number | null
          expected_kwh?: number | null
          id?: string
          inverter_fault_count?: number
          peak_power_kw?: number | null
          peak_power_time?: string | null
          performance_ratio?: number | null
          plant_id: string
          summary_date: string
        }
        Update: {
          co2_avoided_kg?: number | null
          created_at?: string
          data_available_hours?: number | null
          energy_generated_kwh?: number | null
          expected_kwh?: number | null
          id?: string
          inverter_fault_count?: number
          peak_power_kw?: number | null
          peak_power_time?: string | null
          performance_ratio?: number | null
          plant_id?: string
          summary_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "plant_daily_summaries_plant_id_fkey"
            columns: ["plant_id"]
            isOneToOne: false
            referencedRelation: "plants"
            referencedColumns: ["id"]
          }
        ]
      }
      plant_local_setup: {
        Row: {
          acdb_sn: string | null
          created_at: string
          created_by: string | null
          datalogger_mac: string | null
          datalogger_pk: string | null
          dcdb_sn: string | null
          deleted_at: string | null
          deleted_by: string | null
          id: string
          internet_type: string | null
          jio_backup_sim: string | null
          jio_password_encrypted: string | null
          jio_primary_sim: string | null
          local_admin_password_encrypted: string | null
          local_admin_user: string | null
          local_login_ip: string | null
          local_user: string | null
          local_user_password_encrypted: string | null
          notes: string | null
          project_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          acdb_sn?: string | null
          created_at?: string
          created_by?: string | null
          datalogger_mac?: string | null
          datalogger_pk?: string | null
          dcdb_sn?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          internet_type?: string | null
          jio_backup_sim?: string | null
          jio_password_encrypted?: string | null
          jio_primary_sim?: string | null
          local_admin_password_encrypted?: string | null
          local_admin_user?: string | null
          local_login_ip?: string | null
          local_user?: string | null
          local_user_password_encrypted?: string | null
          notes?: string | null
          project_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          acdb_sn?: string | null
          created_at?: string
          created_by?: string | null
          datalogger_mac?: string | null
          datalogger_pk?: string | null
          dcdb_sn?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          internet_type?: string | null
          jio_backup_sim?: string | null
          jio_password_encrypted?: string | null
          jio_primary_sim?: string | null
          local_admin_password_encrypted?: string | null
          local_admin_user?: string | null
          local_login_ip?: string | null
          local_user?: string | null
          local_user_password_encrypted?: string | null
          notes?: string | null
          project_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "plant_local_setup_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_local_setup_deleted_by_fkey"
            columns: ["deleted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_local_setup_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_local_setup_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      plant_monitoring_credentials: {
        Row: {
          commissioning_report_id: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          id: string
          inverter_brand: string | null
          notes: string | null
          password_encrypted: string
          portal_url: string
          project_id: string
          updated_at: string
          updated_by: string | null
          username: string
        }
        Insert: {
          commissioning_report_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          inverter_brand?: string | null
          notes?: string | null
          password_encrypted: string
          portal_url: string
          project_id: string
          updated_at?: string
          updated_by?: string | null
          username: string
        }
        Update: {
          commissioning_report_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          inverter_brand?: string | null
          notes?: string | null
          password_encrypted?: string
          portal_url?: string
          project_id?: string
          updated_at?: string
          updated_by?: string | null
          username?: string
        }
        Relationships: [
          {
            foreignKeyName: "plant_monitoring_credentials_commissioning_report_id_fkey"
            columns: ["commissioning_report_id"]
            isOneToOne: false
            referencedRelation: "commissioning_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_monitoring_credentials_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_monitoring_credentials_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_monitoring_credentials_deleted_by_fkey"
            columns: ["deleted_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_monitoring_credentials_deleted_by_fkey"
            columns: ["deleted_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_monitoring_credentials_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_monitoring_credentials_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plant_monitoring_credentials_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      plants: {
        Row: {
          address_line1: string
          address_line2: string | null
          battery_brand: string | null
          battery_capacity_kwh: number | null
          city: string
          commissioned_date: string
          created_at: string
          customer_profile_id: string | null
          decommission_reason: string | null
          decommissioned_at: string | null
          degradation_rate_pct: number | null
          discom_name: string | null
          expected_annual_kwh: number | null
          id: string
          inverter_brand: string | null
          inverter_model: string | null
          inverter_serial_number: string | null
          is_active: boolean
          last_monitoring_sync: string | null
          latitude: number | null
          longitude: number | null
          monitoring_active: boolean
          monitoring_plant_id: string | null
          monitoring_provider: string | null
          net_meter_number: string | null
          net_metering_active: boolean
          panel_brand: string | null
          panel_count: number
          panel_model: string | null
          pincode: string | null
          plant_name: string
          project_id: string
          state: string
          system_size_kwp: number
          system_type: Database["public"]["Enums"]["system_type"]
          updated_at: string
          warranty_expiry_date: string
        }
        Insert: {
          address_line1: string
          address_line2?: string | null
          battery_brand?: string | null
          battery_capacity_kwh?: number | null
          city: string
          commissioned_date: string
          created_at?: string
          customer_profile_id?: string | null
          decommission_reason?: string | null
          decommissioned_at?: string | null
          degradation_rate_pct?: number | null
          discom_name?: string | null
          expected_annual_kwh?: number | null
          id?: string
          inverter_brand?: string | null
          inverter_model?: string | null
          inverter_serial_number?: string | null
          is_active?: boolean
          last_monitoring_sync?: string | null
          latitude?: number | null
          longitude?: number | null
          monitoring_active?: boolean
          monitoring_plant_id?: string | null
          monitoring_provider?: string | null
          net_meter_number?: string | null
          net_metering_active?: boolean
          panel_brand?: string | null
          panel_count: number
          panel_model?: string | null
          pincode?: string | null
          plant_name: string
          project_id: string
          state?: string
          system_size_kwp: number
          system_type: Database["public"]["Enums"]["system_type"]
          updated_at?: string
          warranty_expiry_date: string
        }
        Update: {
          address_line1?: string
          address_line2?: string | null
          battery_brand?: string | null
          battery_capacity_kwh?: number | null
          city?: string
          commissioned_date?: string
          created_at?: string
          customer_profile_id?: string | null
          decommission_reason?: string | null
          decommissioned_at?: string | null
          degradation_rate_pct?: number | null
          discom_name?: string | null
          expected_annual_kwh?: number | null
          id?: string
          inverter_brand?: string | null
          inverter_model?: string | null
          inverter_serial_number?: string | null
          is_active?: boolean
          last_monitoring_sync?: string | null
          latitude?: number | null
          longitude?: number | null
          monitoring_active?: boolean
          monitoring_plant_id?: string | null
          monitoring_provider?: string | null
          net_meter_number?: string | null
          net_metering_active?: boolean
          panel_brand?: string | null
          panel_count?: number
          panel_model?: string | null
          pincode?: string | null
          plant_name?: string
          project_id?: string
          state?: string
          system_size_kwp?: number
          system_type?: Database["public"]["Enums"]["system_type"]
          updated_at?: string
          warranty_expiry_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "plants_customer_profile_id_fkey"
            columns: ["customer_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plants_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      price_book: {
        Row: {
          base_price: number
          brand: string | null
          created_at: string
          created_by: string | null
          default_qty: number | null
          deleted_at: string | null
          effective_from: string
          effective_until: string | null
          gst_rate: number
          gst_type: Database["public"]["Enums"]["gst_type"]
          hsn_code: string | null
          id: string
          is_active: boolean
          item_category: string
          item_description: string
          last_purchase_price: number | null
          last_reviewed_at: string | null
          model: string | null
          price_variance_pct: number | null
          purchases_above_threshold: number
          rate_updated_at: string | null
          rate_updated_by: string | null
          specification: string | null
          unit: string
          update_recommended: boolean
          updated_at: string
          vendor_name: string | null
        }
        Insert: {
          base_price: number
          brand?: string | null
          created_at?: string
          created_by?: string | null
          default_qty?: number | null
          deleted_at?: string | null
          effective_from?: string
          effective_until?: string | null
          gst_rate: number
          gst_type: Database["public"]["Enums"]["gst_type"]
          hsn_code?: string | null
          id?: string
          is_active?: boolean
          item_category: string
          item_description: string
          last_purchase_price?: number | null
          last_reviewed_at?: string | null
          model?: string | null
          price_variance_pct?: number | null
          purchases_above_threshold?: number
          rate_updated_at?: string | null
          rate_updated_by?: string | null
          specification?: string | null
          unit: string
          update_recommended?: boolean
          updated_at?: string
          vendor_name?: string | null
        }
        Update: {
          base_price?: number
          brand?: string | null
          created_at?: string
          created_by?: string | null
          default_qty?: number | null
          deleted_at?: string | null
          effective_from?: string
          effective_until?: string | null
          gst_rate?: number
          gst_type?: Database["public"]["Enums"]["gst_type"]
          hsn_code?: string | null
          id?: string
          is_active?: boolean
          item_category?: string
          item_description?: string
          last_purchase_price?: number | null
          last_reviewed_at?: string | null
          model?: string | null
          price_variance_pct?: number | null
          purchases_above_threshold?: number
          rate_updated_at?: string | null
          rate_updated_by?: string | null
          specification?: string | null
          unit?: string
          update_recommended?: boolean
          updated_at?: string
          vendor_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "price_book_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "price_book_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "price_book_item_category_fkey"
            columns: ["item_category"]
            isOneToOne: false
            referencedRelation: "item_categories"
            referencedColumns: ["value"]
          },
          {
            foreignKeyName: "price_book_rate_updated_by_fkey"
            columns: ["rate_updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      price_book_accuracy: {
        Row: {
          actual_price: number
          book_price: number
          created_at: string
          exceeds_threshold: boolean
          id: string
          po_item_id: string
          price_book_id: string
          purchase_order_id: string
          recorded_at: string
          variance_pct: number
        }
        Insert: {
          actual_price: number
          book_price: number
          created_at?: string
          exceeds_threshold?: boolean
          id?: string
          po_item_id: string
          price_book_id: string
          purchase_order_id: string
          recorded_at?: string
          variance_pct: number
        }
        Update: {
          actual_price?: number
          book_price?: number
          created_at?: string
          exceeds_threshold?: boolean
          id?: string
          po_item_id?: string
          price_book_id?: string
          purchase_order_id?: string
          recorded_at?: string
          variance_pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "price_book_accuracy_po_item_id_fkey"
            columns: ["po_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "price_book_accuracy_price_book_id_fkey"
            columns: ["price_book_id"]
            isOneToOne: false
            referencedRelation: "price_book"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "price_book_accuracy_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          }
          ]
      }
      processing_jobs: {
        Row: {
          bucket_id: string
          completed_at: string | null
          confidence_score: number | null
          created_at: string | null
          detected_type: string | null
          entity_id: string | null
          entity_type: string | null
          error_message: string | null
          extracted_data: Json | null
          file_path: string
          file_size: number | null
          id: string
          mime_type: string | null
          parse_method: string | null
          processing_time_ms: number | null
          status: string
          tokens_used: number | null
        }
        Insert: {
          bucket_id: string
          completed_at?: string | null
          confidence_score?: number | null
          created_at?: string | null
          detected_type?: string | null
          entity_id?: string | null
          entity_type?: string | null
          error_message?: string | null
          extracted_data?: Json | null
          file_path: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          parse_method?: string | null
          processing_time_ms?: number | null
          status?: string
          tokens_used?: number | null
        }
        Update: {
          bucket_id?: string
          completed_at?: string | null
          confidence_score?: number | null
          created_at?: string | null
          detected_type?: string | null
          entity_id?: string | null
          entity_type?: string | null
          error_message?: string | null
          extracted_data?: Json | null
          file_path?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          parse_method?: string | null
          processing_time_ms?: number | null
          status?: string
          tokens_used?: number | null
        }
        Relationships: []
      }
      procurement_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity_id: string
          entity_type: string
          id: number
          new_value: Json | null
          old_value: Json | null
          reason: string | null
        }
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          id?: number
          new_value?: Json | null
          old_value?: Json | null
          reason?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: number
          new_value?: Json | null
          old_value?: Json | null
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "procurement_audit_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          is_active: boolean
          phone: string | null
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id: string
          is_active?: boolean
          phone?: string | null
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean
          phone?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      proforma_invoices: {
        Row: {
          amount: number
          converted_at: string | null
          converted_to_invoice: boolean
          created_at: string
          gst_amount: number
          id: string
          invoice_id: string | null
          issued_date: string
          notes: string | null
          pdf_storage_path: string | null
          proforma_number: string
          project_id: string
          proposal_id: string | null
          raised_by: string
          total_amount: number
          valid_until: string
        }
        Insert: {
          amount: number
          converted_at?: string | null
          converted_to_invoice?: boolean
          created_at?: string
          gst_amount?: number
          id?: string
          invoice_id?: string | null
          issued_date?: string
          notes?: string | null
          pdf_storage_path?: string | null
          proforma_number: string
          project_id: string
          proposal_id?: string | null
          raised_by: string
          total_amount: number
          valid_until: string
        }
        Update: {
          amount?: number
          converted_at?: string | null
          converted_to_invoice?: boolean
          created_at?: string
          gst_amount?: number
          id?: string
          invoice_id?: string | null
          issued_date?: string
          notes?: string | null
          pdf_storage_path?: string | null
          proforma_number?: string
          project_id?: string
          proposal_id?: string | null
          raised_by?: string
          total_amount?: number
          valid_until?: string
        }
        Relationships: [
          {
            foreignKeyName: "proforma_invoices_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proforma_invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proforma_invoices_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proforma_invoices_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proforma_invoices_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      project_activities: {
        Row: {
          activity_date: string
          contractor_count: number
          created_at: string
          created_by: string
          deleted_at: string | null
          description: string
          done_by: string | null
          id: string
          notes: string | null
          os_count: number
          project_id: string | null
          project_name_custom: string | null
          se_count: number
          stage_custom: string | null
          stage_id: string | null
          updated_at: string
        }
        Insert: {
          activity_date?: string
          contractor_count?: number
          created_at?: string
          created_by: string
          deleted_at?: string | null
          description: string
          done_by?: string | null
          id?: string
          notes?: string | null
          os_count?: number
          project_id?: string | null
          project_name_custom?: string | null
          se_count?: number
          stage_custom?: string | null
          stage_id?: string | null
          updated_at?: string
        }
        Update: {
          activity_date?: string
          contractor_count?: number
          created_at?: string
          created_by?: string
          deleted_at?: string | null
          description?: string
          done_by?: string | null
          id?: string
          notes?: string | null
          os_count?: number
          project_id?: string | null
          project_name_custom?: string | null
          se_count?: number
          stage_custom?: string | null
          stage_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_activities_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_activities_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_activities_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_activities_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "execution_milestones_master"
            referencedColumns: ["id"]
          }
        ]
      }
      project_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string
          created_at: string
          employee_id: string
          id: string
          notes: string | null
          project_id: string
          role_on_project: string
          unassigned_at: string | null
        }
        Insert: {
          assigned_at?: string
          assigned_by: string
          created_at?: string
          employee_id: string
          id?: string
          notes?: string | null
          project_id: string
          role_on_project: string
          unassigned_at?: string | null
        }
        Update: {
          assigned_at?: string
          assigned_by?: string
          created_at?: string
          employee_id?: string
          id?: string
          notes?: string | null
          project_id?: string
          role_on_project?: string
          unassigned_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_assignments_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_assignments_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_assignments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_bois: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          boi_number: number
          created_at: string | null
          id: string
          locked_at: string | null
          locked_by: string | null
          notes: string | null
          prepared_by: string | null
          project_id: string
          status: string
          submitted_at: string | null
          updated_at: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          boi_number?: number
          created_at?: string | null
          id?: string
          locked_at?: string | null
          locked_by?: string | null
          notes?: string | null
          prepared_by?: string | null
          project_id: string
          status?: string
          submitted_at?: string | null
          updated_at?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          boi_number?: number
          created_at?: string | null
          id?: string
          locked_at?: string | null
          locked_by?: string | null
          notes?: string | null
          prepared_by?: string | null
          project_id?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_bois_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_bois_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_bois_locked_by_fkey"
            columns: ["locked_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_bois_locked_by_fkey"
            columns: ["locked_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_bois_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_bois_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_bois_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_boq_item_history: {
        Row: {
          boi_id: string | null
          boq_item_id: string
          changed_at: string
          changed_by: string
          changes: Json
          id: string
          project_id: string
        }
        Insert: {
          boi_id?: string | null
          boq_item_id: string
          changed_at?: string
          changed_by: string
          changes: Json
          id?: string
          project_id: string
        }
        Update: {
          boi_id?: string | null
          boq_item_id?: string
          changed_at?: string
          changed_by?: string
          changes?: Json
          id?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_boq_item_history_boi_id_fkey"
            columns: ["boi_id"]
            isOneToOne: false
            referencedRelation: "project_bois"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_boq_item_history_boq_item_id_fkey"
            columns: ["boq_item_id"]
            isOneToOne: false
            referencedRelation: "project_boq_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_boq_item_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_boq_item_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_boq_item_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_boq_items: {
        Row: {
          actual_quantity: number | null
          actual_total_price: number | null
          actual_unit_price: number | null
          bill_status: string
          boi_id: string | null
          bom_line_id: string | null
          brand: string | null
          created_at: string
          dispatched_qty: number
          gst_rate: number
          gst_type: string
          hsn_code: string | null
          id: string
          item_category: string
          item_description: string
          line_number: number
          model: string | null
          notes: string | null
          price_book_id: string | null
          procurement_status: string
          project_id: string
          purchase_order_id: string | null
          quantity: number
          received_qty: number
          total_price: number
          unit: string
          unit_price: number
          updated_at: string
          vendor_id: string | null
          vendor_name: string | null
          voucher_no: string | null
        }
        Insert: {
          actual_quantity?: number | null
          actual_total_price?: number | null
          actual_unit_price?: number | null
          bill_status?: string
          boi_id?: string | null
          bom_line_id?: string | null
          brand?: string | null
          created_at?: string
          dispatched_qty?: number
          gst_rate?: number
          gst_type?: string
          hsn_code?: string | null
          id?: string
          item_category: string
          item_description: string
          line_number?: number
          model?: string | null
          notes?: string | null
          price_book_id?: string | null
          procurement_status?: string
          project_id: string
          purchase_order_id?: string | null
          quantity?: number
          received_qty?: number
          total_price?: number
          unit?: string
          unit_price?: number
          updated_at?: string
          vendor_id?: string | null
          vendor_name?: string | null
          voucher_no?: string | null
        }
        Update: {
          actual_quantity?: number | null
          actual_total_price?: number | null
          actual_unit_price?: number | null
          bill_status?: string
          boi_id?: string | null
          bom_line_id?: string | null
          brand?: string | null
          created_at?: string
          dispatched_qty?: number
          gst_rate?: number
          gst_type?: string
          hsn_code?: string | null
          id?: string
          item_category?: string
          item_description?: string
          line_number?: number
          model?: string | null
          notes?: string | null
          price_book_id?: string | null
          procurement_status?: string
          project_id?: string
          purchase_order_id?: string | null
          quantity?: number
          received_qty?: number
          total_price?: number
          unit?: string
          unit_price?: number
          updated_at?: string
          vendor_id?: string | null
          vendor_name?: string | null
          voucher_no?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_boq_items_boi_id_fkey"
            columns: ["boi_id"]
            isOneToOne: false
            referencedRelation: "project_bois"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_boq_items_bom_line_id_fkey"
            columns: ["bom_line_id"]
            isOneToOne: false
            referencedRelation: "proposal_bom_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_boq_items_price_book_id_fkey"
            columns: ["price_book_id"]
            isOneToOne: false
            referencedRelation: "price_book"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_boq_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_boq_items_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_boq_items_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      project_cash_positions: {
        Row: {
          created_at: string
          days_invested: number
          id: string
          invested_since: string | null
          is_invested: boolean
          last_computed_at: string
          net_cash_position: number
          project_id: string
          total_contracted: number
          total_invoiced: number
          total_outstanding: number
          total_paid_to_vendors: number
          total_po_value: number
          total_received: number
          total_vendor_outstanding: number
          uninvoiced_milestone_alert: boolean
          uninvoiced_since: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          days_invested?: number
          id?: string
          invested_since?: string | null
          is_invested?: boolean
          last_computed_at?: string
          net_cash_position?: number
          project_id: string
          total_contracted?: number
          total_invoiced?: number
          total_outstanding?: number
          total_paid_to_vendors?: number
          total_po_value?: number
          total_received?: number
          total_vendor_outstanding?: number
          uninvoiced_milestone_alert?: boolean
          uninvoiced_since?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          days_invested?: number
          id?: string
          invested_since?: string | null
          is_invested?: boolean
          last_computed_at?: string
          net_cash_position?: number
          project_id?: string
          total_contracted?: number
          total_invoiced?: number
          total_outstanding?: number
          total_paid_to_vendors?: number
          total_po_value?: number
          total_received?: number
          total_vendor_outstanding?: number
          uninvoiced_milestone_alert?: boolean
          uninvoiced_since?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_cash_positions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_change_orders: {
        Row: {
          additional_value: number
          approved_by_internal: string | null
          approved_internally_at: string | null
          change_order_number: string
          created_at: string
          customer_accepted_at: string | null
          customer_otp_verified: boolean
          customer_otp_verified_at: string | null
          description: string
          id: string
          notes: string | null
          pdf_storage_path: string | null
          prepared_by: string
          project_id: string
          requested_by: string
          revised_total: number
        }
        Insert: {
          additional_value?: number
          approved_by_internal?: string | null
          approved_internally_at?: string | null
          change_order_number: string
          created_at?: string
          customer_accepted_at?: string | null
          customer_otp_verified?: boolean
          customer_otp_verified_at?: string | null
          description: string
          id?: string
          notes?: string | null
          pdf_storage_path?: string | null
          prepared_by: string
          project_id: string
          requested_by: string
          revised_total: number
        }
        Update: {
          additional_value?: number
          approved_by_internal?: string | null
          approved_internally_at?: string | null
          change_order_number?: string
          created_at?: string
          customer_accepted_at?: string | null
          customer_otp_verified?: boolean
          customer_otp_verified_at?: string | null
          description?: string
          id?: string
          notes?: string | null
          pdf_storage_path?: string | null
          prepared_by?: string
          project_id?: string
          requested_by?: string
          revised_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "project_change_orders_approved_by_internal_fkey"
            columns: ["approved_by_internal"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_change_orders_approved_by_internal_fkey"
            columns: ["approved_by_internal"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_change_orders_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_change_orders_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_change_orders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_completion_components: {
        Row: {
          checklist_steps_completed: number | null
          checklist_steps_total: number | null
          component_name: string
          component_pct: number
          component_type: string
          created_at: string
          current_value: number | null
          id: string
          is_completed: boolean | null
          last_updated_at: string | null
          last_updated_by: string | null
          milestone_id: string
          photo_verified: boolean
          project_id: string
          requires_photo: boolean
          target_value: number | null
          updated_at: string
        }
        Insert: {
          checklist_steps_completed?: number | null
          checklist_steps_total?: number | null
          component_name: string
          component_pct?: number
          component_type: string
          created_at?: string
          current_value?: number | null
          id?: string
          is_completed?: boolean | null
          last_updated_at?: string | null
          last_updated_by?: string | null
          milestone_id: string
          photo_verified?: boolean
          project_id: string
          requires_photo?: boolean
          target_value?: number | null
          updated_at?: string
        }
        Update: {
          checklist_steps_completed?: number | null
          checklist_steps_total?: number | null
          component_name?: string
          component_pct?: number
          component_type?: string
          created_at?: string
          current_value?: number | null
          id?: string
          is_completed?: boolean | null
          last_updated_at?: string | null
          last_updated_by?: string | null
          milestone_id?: string
          photo_verified?: boolean
          project_id?: string
          requires_photo?: boolean
          target_value?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_completion_components_last_updated_by_fkey"
            columns: ["last_updated_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_completion_components_last_updated_by_fkey"
            columns: ["last_updated_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_completion_components_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "project_milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_completion_components_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_completion_items: {
        Row: {
          completed: boolean
          completed_at: string | null
          completed_by: string | null
          component: string
          id: string
          notes: string | null
          project_id: string
        }
        Insert: {
          completed?: boolean
          completed_at?: string | null
          completed_by?: string | null
          component: string
          id?: string
          notes?: string | null
          project_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          completed_by?: string | null
          component?: string
          id?: string
          notes?: string | null
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_completion_items_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_completion_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_cost_variances: {
        Row: {
          actual_cost: number
          created_at: string
          estimated_cost: number
          id: string
          item_category: string
          notes: string | null
          profitability_id: string
          project_id: string
          variance_amount: number
          variance_pct: number
        }
        Insert: {
          actual_cost: number
          created_at?: string
          estimated_cost: number
          id?: string
          item_category: string
          notes?: string | null
          profitability_id: string
          project_id: string
          variance_amount: number
          variance_pct: number
        }
        Update: {
          actual_cost?: number
          created_at?: string
          estimated_cost?: number
          id?: string
          item_category?: string
          notes?: string | null
          profitability_id?: string
          project_id?: string
          variance_amount?: number
          variance_pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "project_cost_variances_profitability_id_fkey"
            columns: ["profitability_id"]
            isOneToOne: false
            referencedRelation: "project_profitability"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_cost_variances_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_dc_counters: {
        Row: {
          last_seq: number
          project_id: string
        }
        Insert: {
          last_seq?: number
          project_id: string
        }
        Update: {
          last_seq?: number
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_dc_counters_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_delay_log: {
        Row: {
          created_at: string
          customer_notified: boolean
          customer_notified_at: string | null
          delay_days: number | null
          delay_end_date: string | null
          delay_start_date: string
          description: string
          id: string
          is_weather_auto: boolean
          logged_by: string
          milestone_id: string | null
          project_id: string
          responsibility: Database["public"]["Enums"]["delay_responsibility"]
        }
        Insert: {
          created_at?: string
          customer_notified?: boolean
          customer_notified_at?: string | null
          delay_days?: number | null
          delay_end_date?: string | null
          delay_start_date: string
          description: string
          id?: string
          is_weather_auto?: boolean
          logged_by: string
          milestone_id?: string | null
          project_id: string
          responsibility: Database["public"]["Enums"]["delay_responsibility"]
        }
        Update: {
          created_at?: string
          customer_notified?: boolean
          customer_notified_at?: string | null
          delay_days?: number | null
          delay_end_date?: string | null
          delay_start_date?: string
          description?: string
          id?: string
          is_weather_auto?: boolean
          logged_by?: string
          milestone_id?: string | null
          project_id?: string
          responsibility?: Database["public"]["Enums"]["delay_responsibility"]
        }
        Relationships: [
          {
            foreignKeyName: "project_delay_log_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_delay_log_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_delay_log_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "project_milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_delay_log_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_handovers: {
        Row: {
          acknowledgement_method: string | null
          amc_converted: boolean
          amc_quote_included: boolean
          amc_quote_sent: boolean
          amc_quote_sent_at: string | null
          as_built_drawing_included: boolean
          commissioning_report_id: string
          commissioning_report_included: boolean
          created_at: string
          customer_acknowledged: boolean
          customer_acknowledged_at: string | null
          handover_date: string
          handover_pack_storage_path: string | null
          id: string
          net_metering_docs_included: boolean
          notes: string | null
          prepared_by: string
          project_id: string
          subsidy_docs_included: boolean
          updated_at: string
          user_manual_included: boolean
          warranty_certificate_included: boolean
        }
        Insert: {
          acknowledgement_method?: string | null
          amc_converted?: boolean
          amc_quote_included?: boolean
          amc_quote_sent?: boolean
          amc_quote_sent_at?: string | null
          as_built_drawing_included?: boolean
          commissioning_report_id: string
          commissioning_report_included?: boolean
          created_at?: string
          customer_acknowledged?: boolean
          customer_acknowledged_at?: string | null
          handover_date: string
          handover_pack_storage_path?: string | null
          id?: string
          net_metering_docs_included?: boolean
          notes?: string | null
          prepared_by: string
          project_id: string
          subsidy_docs_included?: boolean
          updated_at?: string
          user_manual_included?: boolean
          warranty_certificate_included?: boolean
        }
        Update: {
          acknowledgement_method?: string | null
          amc_converted?: boolean
          amc_quote_included?: boolean
          amc_quote_sent?: boolean
          amc_quote_sent_at?: string | null
          as_built_drawing_included?: boolean
          commissioning_report_id?: string
          commissioning_report_included?: boolean
          created_at?: string
          customer_acknowledged?: boolean
          customer_acknowledged_at?: string | null
          handover_date?: string
          handover_pack_storage_path?: string | null
          id?: string
          net_metering_docs_included?: boolean
          notes?: string | null
          prepared_by?: string
          project_id?: string
          subsidy_docs_included?: boolean
          updated_at?: string
          user_manual_included?: boolean
          warranty_certificate_included?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "project_handovers_commissioning_report_id_fkey"
            columns: ["commissioning_report_id"]
            isOneToOne: false
            referencedRelation: "commissioning_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_handovers_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_handovers_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_handovers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_issues: {
        Row: {
          assigned_to: string | null
          created_at: string
          deleted_at: string | null
          description: string
          id: string
          is_resolved: boolean
          issue_type: string
          milestone_id: string | null
          project_id: string
          raised_by: string
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          title: string
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          created_at?: string
          deleted_at?: string | null
          description: string
          id?: string
          is_resolved?: boolean
          issue_type: string
          milestone_id?: string | null
          project_id: string
          raised_by: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string
          id?: string
          is_resolved?: boolean
          issue_type?: string
          milestone_id?: string | null
          project_id?: string
          raised_by?: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_issues_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_issues_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_issues_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "project_milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_issues_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_issues_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_issues_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_issues_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_issues_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      project_milestone_weights: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          milestone_name: string
          segment: Database["public"]["Enums"]["customer_segment"]
          system_type: Database["public"]["Enums"]["system_type"]
          updated_at: string
          weight_pct: number
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          milestone_name: string
          segment: Database["public"]["Enums"]["customer_segment"]
          system_type: Database["public"]["Enums"]["system_type"]
          updated_at?: string
          weight_pct: number
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          milestone_name?: string
          segment?: Database["public"]["Enums"]["customer_segment"]
          system_type?: Database["public"]["Enums"]["system_type"]
          updated_at?: string
          weight_pct?: number
        }
        Relationships: []
      }
      project_milestones: {
        Row: {
          actual_end_date: string | null
          actual_start_date: string | null
          blocked_reason: string | null
          blocked_since: string | null
          completion_pct: number
          created_at: string
          id: string
          invoice_unlocked: boolean
          invoice_unlocked_at: string | null
          is_blocked: boolean
          is_payment_gate: boolean
          milestone_name: string
          milestone_order: number
          notes: string | null
          payment_gate_number: number | null
          planned_end_date: string | null
          planned_start_date: string | null
          project_id: string
          status: Database["public"]["Enums"]["milestone_status"]
          updated_at: string
        }
        Insert: {
          actual_end_date?: string | null
          actual_start_date?: string | null
          blocked_reason?: string | null
          blocked_since?: string | null
          completion_pct?: number
          created_at?: string
          id?: string
          invoice_unlocked?: boolean
          invoice_unlocked_at?: string | null
          is_blocked?: boolean
          is_payment_gate?: boolean
          milestone_name: string
          milestone_order: number
          notes?: string | null
          payment_gate_number?: number | null
          planned_end_date?: string | null
          planned_start_date?: string | null
          project_id: string
          status?: Database["public"]["Enums"]["milestone_status"]
          updated_at?: string
        }
        Update: {
          actual_end_date?: string | null
          actual_start_date?: string | null
          blocked_reason?: string | null
          blocked_since?: string | null
          completion_pct?: number
          created_at?: string
          id?: string
          invoice_unlocked?: boolean
          invoice_unlocked_at?: string | null
          is_blocked?: boolean
          is_payment_gate?: boolean
          milestone_name?: string
          milestone_order?: number
          notes?: string | null
          payment_gate_number?: number | null
          planned_end_date?: string | null
          planned_start_date?: string | null
          project_id?: string
          status?: Database["public"]["Enums"]["milestone_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_milestones_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_profitability: {
        Row: {
          change_order_value: number
          civil_cost_actual: number
          contracted_value: number
          created_at: string
          finalised_at: string | null
          finalised_by: string | null
          gross_margin_pct: number
          gross_profit: number
          id: string
          is_final: boolean
          labour_cost_actual: number
          labour_cost_estimated: number
          margin_vs_proposal_pct: number | null
          material_cost_actual: number
          material_cost_estimated: number
          other_cost_actual: number
          project_id: string
          total_cost_actual: number
          total_cost_estimated: number
          total_revenue: number
          transport_cost_actual: number
          updated_at: string
        }
        Insert: {
          change_order_value?: number
          civil_cost_actual?: number
          contracted_value: number
          created_at?: string
          finalised_at?: string | null
          finalised_by?: string | null
          gross_margin_pct?: number
          gross_profit?: number
          id?: string
          is_final?: boolean
          labour_cost_actual?: number
          labour_cost_estimated?: number
          margin_vs_proposal_pct?: number | null
          material_cost_actual?: number
          material_cost_estimated?: number
          other_cost_actual?: number
          project_id: string
          total_cost_actual?: number
          total_cost_estimated?: number
          total_revenue: number
          transport_cost_actual?: number
          updated_at?: string
        }
        Update: {
          change_order_value?: number
          civil_cost_actual?: number
          contracted_value?: number
          created_at?: string
          finalised_at?: string | null
          finalised_by?: string | null
          gross_margin_pct?: number
          gross_profit?: number
          id?: string
          is_final?: boolean
          labour_cost_actual?: number
          labour_cost_estimated?: number
          margin_vs_proposal_pct?: number | null
          material_cost_actual?: number
          material_cost_estimated?: number
          other_cost_actual?: number
          project_id?: string
          total_cost_actual?: number
          total_cost_estimated?: number
          total_revenue?: number
          transport_cost_actual?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_profitability_finalised_by_fkey"
            columns: ["finalised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_profitability_finalised_by_fkey"
            columns: ["finalised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_profitability_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_reconciliation: {
        Row: {
          cost_erp: number | null
          created_at: string
          match_method: string | null
          match_score: number | null
          matched_sheet_id: string | null
          notes: string | null
          preferred_source: string
          project_id: string
          resolved_status: string | null
          resolved_year: number | null
          revenue_erp: number | null
          reviewed_at: string | null
          reviewed_by: string | null
          sheet_actual_cost: number | null
          sheet_project_cost: number | null
          status: string
          updated_at: string
        }
        Insert: {
          cost_erp?: number | null
          created_at?: string
          match_method?: string | null
          match_score?: number | null
          matched_sheet_id?: string | null
          notes?: string | null
          preferred_source?: string
          project_id: string
          resolved_status?: string | null
          resolved_year?: number | null
          revenue_erp?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sheet_actual_cost?: number | null
          sheet_project_cost?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          cost_erp?: number | null
          created_at?: string
          match_method?: string | null
          match_score?: number | null
          matched_sheet_id?: string | null
          notes?: string | null
          preferred_source?: string
          project_id?: string
          resolved_status?: string | null
          resolved_year?: number | null
          revenue_erp?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sheet_actual_cost?: number | null
          sheet_project_cost?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_reconciliation_matched_sheet_id_fkey"
            columns: ["matched_sheet_id"]
            isOneToOne: false
            referencedRelation: "recon_sheet_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_reconciliation_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_reconciliation_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_reconciliation_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      project_review_audit: {
        Row: {
          decision: string
          duplicate_of_project_id: string | null
          id: string
          losing_score: number | null
          made_at: string
          made_by: string
          new_contracted_value: number | null
          new_size_kwp: number | null
          notes: string | null
          prev_contracted_value: number | null
          prev_size_kwp: number | null
          project_id: string
          winning_score: number | null
        }
        Insert: {
          decision: string
          duplicate_of_project_id?: string | null
          id?: string
          losing_score?: number | null
          made_at?: string
          made_by: string
          new_contracted_value?: number | null
          new_size_kwp?: number | null
          notes?: string | null
          prev_contracted_value?: number | null
          prev_size_kwp?: number | null
          project_id: string
          winning_score?: number | null
        }
        Update: {
          decision?: string
          duplicate_of_project_id?: string | null
          id?: string
          losing_score?: number | null
          made_at?: string
          made_by?: string
          new_contracted_value?: number | null
          new_size_kwp?: number | null
          notes?: string | null
          prev_contracted_value?: number | null
          prev_size_kwp?: number | null
          project_id?: string
          winning_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "project_review_audit_duplicate_of_project_id_fkey"
            columns: ["duplicate_of_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_review_audit_made_by_fkey"
            columns: ["made_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_review_audit_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      project_status_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          from_status: Database["public"]["Enums"]["project_status"] | null
          id: string
          project_id: string
          reason: string | null
          to_status: Database["public"]["Enums"]["project_status"]
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["project_status"] | null
          id?: string
          project_id: string
          reason?: string | null
          to_status: Database["public"]["Enums"]["project_status"]
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["project_status"] | null
          id?: string
          project_id?: string
          reason?: string | null
          to_status?: Database["public"]["Enums"]["project_status"]
        }
        Relationships: [
          {
            foreignKeyName: "project_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_status_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      projects: {
        Row: {
          actual_end_date: string | null
          actual_start_date: string | null
          actuals_locked: boolean | null
          actuals_locked_at: string | null
          actuals_locked_by: string | null
          advance_amount: number
          advance_received_at: string
          automation_pause_reason: string | null
          automation_paused: boolean
          battery_brand: string | null
          battery_capacity_kwh: number | null
          battery_model: string | null
          billing_address: string | null
          boi_locked: boolean | null
          boi_locked_at: string | null
          boi_locked_by: string | null
          boq_completed: boolean | null
          boq_completed_at: string | null
          boq_sent_to_purchase_at: string | null
          boq_sent_to_purchase_by: string | null
          boq_variance_narrative: string | null
          boq_variance_narrative_at: string | null
          boq_variance_narrative_model: string | null
          builder_civil_cleared: boolean
          builder_civil_cleared_at: string | null
          builder_name: string | null
          cable_brand: string | null
          cable_model: string | null
          ceig_cleared: boolean
          ceig_cleared_at: string | null
          ceig_required: boolean
          ceig_scope: string
          commissioned_date: string | null
          company_id: string | null
          completion_pct: number
          contracted_value: number
          created_at: string
          customer_email: string | null
          customer_name: string
          customer_phone: string
          customer_profile_id: string | null
          data_verified_at: string | null
          data_verified_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          estimated_site_expenses_budget: number
          handover_pdf_path: string | null
          has_builder_scope: boolean
          id: string
          inverter_brand: string | null
          inverter_capacity_kw: number | null
          inverter_model: string | null
          lead_id: string | null
          location_map_link: string | null
          needs_site_design: boolean
          needs_site_design_note: string | null
          needs_site_design_requested_at: string | null
          needs_site_design_requested_by: string | null
          next_followup_date: string | null
          notes: string | null
          order_date: string | null
          panel_brand: string | null
          panel_count: number
          panel_model: string | null
          panel_wattage: number | null
          planned_end_date: string | null
          planned_start_date: string | null
          primary_contact_id: string | null
          procurement_priority: string | null
          procurement_received_date: string | null
          procurement_status: string | null
          project_cost_manual: number | null
          project_manager_id: string | null
          project_name: string | null
          project_number: string
          project_type: string
          proposal_id: string | null
          review_status: string
          scope_civil: string | null
          scope_la: string | null
          scope_meter: string | null
          site_address_line1: string
          site_address_line2: string | null
          site_city: string
          site_latitude: number | null
          site_longitude: number | null
          site_pincode: string | null
          site_state: string
          site_supervisor_id: string | null
          status: Database["public"]["Enums"]["project_status"]
          status_rank: number | null
          status_updated_at: string
          structure_type: string | null
          system_size_kwp: number
          system_type: Database["public"]["Enums"]["system_type"]
          updated_at: string
          zoho_project_id: string | null
        }
        Insert: {
          actual_end_date?: string | null
          actual_start_date?: string | null
          actuals_locked?: boolean | null
          actuals_locked_at?: string | null
          actuals_locked_by?: string | null
          advance_amount: number
          advance_received_at: string
          automation_pause_reason?: string | null
          automation_paused?: boolean
          battery_brand?: string | null
          battery_capacity_kwh?: number | null
          battery_model?: string | null
          billing_address?: string | null
          boi_locked?: boolean | null
          boi_locked_at?: string | null
          boi_locked_by?: string | null
          boq_completed?: boolean | null
          boq_completed_at?: string | null
          boq_sent_to_purchase_at?: string | null
          boq_sent_to_purchase_by?: string | null
          boq_variance_narrative?: string | null
          boq_variance_narrative_at?: string | null
          boq_variance_narrative_model?: string | null
          builder_civil_cleared?: boolean
          builder_civil_cleared_at?: string | null
          builder_name?: string | null
          cable_brand?: string | null
          cable_model?: string | null
          ceig_cleared?: boolean
          ceig_cleared_at?: string | null
          ceig_required?: boolean
          ceig_scope?: string
          commissioned_date?: string | null
          company_id?: string | null
          completion_pct?: number
          contracted_value: number
          created_at?: string
          customer_email?: string | null
          customer_name: string
          customer_phone: string
          customer_profile_id?: string | null
          data_verified_at?: string | null
          data_verified_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          estimated_site_expenses_budget?: number
          handover_pdf_path?: string | null
          has_builder_scope?: boolean
          id?: string
          inverter_brand?: string | null
          inverter_capacity_kw?: number | null
          inverter_model?: string | null
          lead_id?: string | null
          location_map_link?: string | null
          needs_site_design?: boolean
          needs_site_design_note?: string | null
          needs_site_design_requested_at?: string | null
          needs_site_design_requested_by?: string | null
          next_followup_date?: string | null
          notes?: string | null
          order_date?: string | null
          panel_brand?: string | null
          panel_count: number
          panel_model?: string | null
          panel_wattage?: number | null
          planned_end_date?: string | null
          planned_start_date?: string | null
          primary_contact_id?: string | null
          procurement_priority?: string | null
          procurement_received_date?: string | null
          procurement_status?: string | null
          project_cost_manual?: number | null
          project_manager_id?: string | null
          project_name?: string | null
          project_number: string
          project_type?: string
          proposal_id?: string | null
          review_status?: string
          scope_civil?: string | null
          scope_la?: string | null
          scope_meter?: string | null
          site_address_line1: string
          site_address_line2?: string | null
          site_city: string
          site_latitude?: number | null
          site_longitude?: number | null
          site_pincode?: string | null
          site_state?: string
          site_supervisor_id?: string | null
          status?: Database["public"]["Enums"]["project_status"]
          status_rank?: number | null
          status_updated_at?: string
          structure_type?: string | null
          system_size_kwp: number
          system_type: Database["public"]["Enums"]["system_type"]
          updated_at?: string
          zoho_project_id?: string | null
        }
        Update: {
          actual_end_date?: string | null
          actual_start_date?: string | null
          actuals_locked?: boolean | null
          actuals_locked_at?: string | null
          actuals_locked_by?: string | null
          advance_amount?: number
          advance_received_at?: string
          automation_pause_reason?: string | null
          automation_paused?: boolean
          battery_brand?: string | null
          battery_capacity_kwh?: number | null
          battery_model?: string | null
          billing_address?: string | null
          boi_locked?: boolean | null
          boi_locked_at?: string | null
          boi_locked_by?: string | null
          boq_completed?: boolean | null
          boq_completed_at?: string | null
          boq_sent_to_purchase_at?: string | null
          boq_sent_to_purchase_by?: string | null
          boq_variance_narrative?: string | null
          boq_variance_narrative_at?: string | null
          boq_variance_narrative_model?: string | null
          builder_civil_cleared?: boolean
          builder_civil_cleared_at?: string | null
          builder_name?: string | null
          cable_brand?: string | null
          cable_model?: string | null
          ceig_cleared?: boolean
          ceig_cleared_at?: string | null
          ceig_required?: boolean
          ceig_scope?: string
          commissioned_date?: string | null
          company_id?: string | null
          completion_pct?: number
          contracted_value?: number
          created_at?: string
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string
          customer_profile_id?: string | null
          data_verified_at?: string | null
          data_verified_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          estimated_site_expenses_budget?: number
          handover_pdf_path?: string | null
          has_builder_scope?: boolean
          id?: string
          inverter_brand?: string | null
          inverter_capacity_kw?: number | null
          inverter_model?: string | null
          lead_id?: string | null
          location_map_link?: string | null
          needs_site_design?: boolean
          needs_site_design_note?: string | null
          needs_site_design_requested_at?: string | null
          needs_site_design_requested_by?: string | null
          next_followup_date?: string | null
          notes?: string | null
          order_date?: string | null
          panel_brand?: string | null
          panel_count?: number
          panel_model?: string | null
          panel_wattage?: number | null
          planned_end_date?: string | null
          planned_start_date?: string | null
          primary_contact_id?: string | null
          procurement_priority?: string | null
          procurement_received_date?: string | null
          procurement_status?: string | null
          project_cost_manual?: number | null
          project_manager_id?: string | null
          project_name?: string | null
          project_number?: string
          project_type?: string
          proposal_id?: string | null
          review_status?: string
          scope_civil?: string | null
          scope_la?: string | null
          scope_meter?: string | null
          site_address_line1?: string
          site_address_line2?: string | null
          site_city?: string
          site_latitude?: number | null
          site_longitude?: number | null
          site_pincode?: string | null
          site_state?: string
          site_supervisor_id?: string | null
          status?: Database["public"]["Enums"]["project_status"]
          status_rank?: number | null
          status_updated_at?: string
          structure_type?: string | null
          system_size_kwp?: number
          system_type?: Database["public"]["Enums"]["system_type"]
          updated_at?: string
          zoho_project_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_actuals_locked_by_fkey"
            columns: ["actuals_locked_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_actuals_locked_by_fkey"
            columns: ["actuals_locked_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_boi_locked_by_fkey"
            columns: ["boi_locked_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_boi_locked_by_fkey"
            columns: ["boi_locked_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_boq_sent_to_purchase_by_fkey"
            columns: ["boq_sent_to_purchase_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_boq_sent_to_purchase_by_fkey"
            columns: ["boq_sent_to_purchase_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_customer_profile_id_fkey"
            columns: ["customer_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_deleted_by_fkey"
            columns: ["deleted_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_deleted_by_fkey"
            columns: ["deleted_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_needs_site_design_requested_by_fkey"
            columns: ["needs_site_design_requested_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_needs_site_design_requested_by_fkey"
            columns: ["needs_site_design_requested_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_primary_contact_id_fkey"
            columns: ["primary_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_project_manager_id_fkey"
            columns: ["project_manager_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_project_manager_id_fkey"
            columns: ["project_manager_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: true
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_site_supervisor_id_fkey"
            columns: ["site_supervisor_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_site_supervisor_id_fkey"
            columns: ["site_supervisor_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_analytics: {
        Row: {
          avg_days_to_acceptance: number | null
          avg_deal_size: number | null
          avg_margin_pct: number | null
          avg_revisions_per_deal: number | null
          created_at: string
          id: string
          month_year: string
          proposals_accepted: number
          proposals_created: number
          proposals_expired: number
          proposals_rejected: number
          proposals_sent: number
          pvlib_fallback_count: number
          pvwatts_used_count: number
          sales_engineer_id: string | null
          total_lost_value: number
          total_quoted_value: number
          total_won_value: number
          updated_at: string
          win_rate_pct: number | null
        }
        Insert: {
          avg_days_to_acceptance?: number | null
          avg_deal_size?: number | null
          avg_margin_pct?: number | null
          avg_revisions_per_deal?: number | null
          created_at?: string
          id?: string
          month_year: string
          proposals_accepted?: number
          proposals_created?: number
          proposals_expired?: number
          proposals_rejected?: number
          proposals_sent?: number
          pvlib_fallback_count?: number
          pvwatts_used_count?: number
          sales_engineer_id?: string | null
          total_lost_value?: number
          total_quoted_value?: number
          total_won_value?: number
          updated_at?: string
          win_rate_pct?: number | null
        }
        Update: {
          avg_days_to_acceptance?: number | null
          avg_deal_size?: number | null
          avg_margin_pct?: number | null
          avg_revisions_per_deal?: number | null
          created_at?: string
          id?: string
          month_year?: string
          proposals_accepted?: number
          proposals_created?: number
          proposals_expired?: number
          proposals_rejected?: number
          proposals_sent?: number
          pvlib_fallback_count?: number
          pvwatts_used_count?: number
          sales_engineer_id?: string | null
          total_lost_value?: number
          total_quoted_value?: number
          total_won_value?: number
          updated_at?: string
          win_rate_pct?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "proposal_analytics_sales_engineer_id_fkey"
            columns: ["sales_engineer_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_analytics_sales_engineer_id_fkey"
            columns: ["sales_engineer_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_bom_lines: {
        Row: {
          brand: string | null
          corrected_cost: number | null
          correction_factor: number | null
          correction_overridden: boolean
          created_at: string
          gst_amount: number
          gst_rate: number
          gst_type: Database["public"]["Enums"]["gst_type"]
          hsn_code: string | null
          id: string
          item_category: string
          item_description: string
          line_number: number
          model: string | null
          notes: string | null
          override_reason: string | null
          price_book_id: string | null
          proposal_id: string
          quantity: number
          raw_estimated_cost: number | null
          scope_owner: Database["public"]["Enums"]["scope_owner"]
          total_price: number
          unit: string
          unit_price: number
          updated_at: string
        }
        Insert: {
          brand?: string | null
          corrected_cost?: number | null
          correction_factor?: number | null
          correction_overridden?: boolean
          created_at?: string
          gst_amount: number
          gst_rate: number
          gst_type: Database["public"]["Enums"]["gst_type"]
          hsn_code?: string | null
          id?: string
          item_category: string
          item_description: string
          line_number: number
          model?: string | null
          notes?: string | null
          override_reason?: string | null
          price_book_id?: string | null
          proposal_id: string
          quantity: number
          raw_estimated_cost?: number | null
          scope_owner?: Database["public"]["Enums"]["scope_owner"]
          total_price: number
          unit: string
          unit_price: number
          updated_at?: string
        }
        Update: {
          brand?: string | null
          corrected_cost?: number | null
          correction_factor?: number | null
          correction_overridden?: boolean
          created_at?: string
          gst_amount?: number
          gst_rate?: number
          gst_type?: Database["public"]["Enums"]["gst_type"]
          hsn_code?: string | null
          id?: string
          item_category?: string
          item_description?: string
          line_number?: number
          model?: string | null
          notes?: string | null
          override_reason?: string | null
          price_book_id?: string | null
          proposal_id?: string
          quantity?: number
          raw_estimated_cost?: number | null
          scope_owner?: Database["public"]["Enums"]["scope_owner"]
          total_price?: number
          unit?: string
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_bom_lines_price_book_id_fkey"
            columns: ["price_book_id"]
            isOneToOne: false
            referencedRelation: "price_book"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_bom_lines_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_correction_log: {
        Row: {
          bom_line_id: string
          created_at: string
          id: string
          item_category: string
          overridden_by: string
          override_corrected_cost: number
          override_factor: number
          proposal_id: string
          raw_cost: number
          reason: string
          system_corrected_cost: number
          system_factor: number
        }
        Insert: {
          bom_line_id: string
          created_at?: string
          id?: string
          item_category: string
          overridden_by: string
          override_corrected_cost: number
          override_factor: number
          proposal_id: string
          raw_cost: number
          reason: string
          system_corrected_cost: number
          system_factor: number
        }
        Update: {
          bom_line_id?: string
          created_at?: string
          id?: string
          item_category?: string
          overridden_by?: string
          override_corrected_cost?: number
          override_factor?: number
          proposal_id?: string
          raw_cost?: number
          reason?: string
          system_corrected_cost?: number
          system_factor?: number
        }
        Relationships: [
          {
            foreignKeyName: "proposal_correction_log_bom_line_id_fkey"
            columns: ["bom_line_id"]
            isOneToOne: false
            referencedRelation: "proposal_bom_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_correction_log_overridden_by_fkey"
            columns: ["overridden_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_correction_log_overridden_by_fkey"
            columns: ["overridden_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_correction_log_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_digital_acceptance: {
        Row: {
          acceptance_declaration: string | null
          accepted_at: string | null
          accepted_by_name: string | null
          accepted_from_ip: string | null
          access_token: string
          created_at: string
          first_viewed_at: string | null
          id: string
          last_viewed_at: string | null
          otp_requested_at: string | null
          otp_sent_to_phone: string | null
          otp_verified: boolean
          otp_verified_at: string | null
          proposal_id: string
          rejected_at: string | null
          rejected_via_portal: boolean
          rejection_reason_portal: string | null
          token_expires_at: string
          view_count: number
          viewed_from_device: string | null
          viewed_from_ip: string | null
        }
        Insert: {
          acceptance_declaration?: string | null
          accepted_at?: string | null
          accepted_by_name?: string | null
          accepted_from_ip?: string | null
          access_token: string
          created_at?: string
          first_viewed_at?: string | null
          id?: string
          last_viewed_at?: string | null
          otp_requested_at?: string | null
          otp_sent_to_phone?: string | null
          otp_verified?: boolean
          otp_verified_at?: string | null
          proposal_id: string
          rejected_at?: string | null
          rejected_via_portal?: boolean
          rejection_reason_portal?: string | null
          token_expires_at: string
          view_count?: number
          viewed_from_device?: string | null
          viewed_from_ip?: string | null
        }
        Update: {
          acceptance_declaration?: string | null
          accepted_at?: string | null
          accepted_by_name?: string | null
          accepted_from_ip?: string | null
          access_token?: string
          created_at?: string
          first_viewed_at?: string | null
          id?: string
          last_viewed_at?: string | null
          otp_requested_at?: string | null
          otp_sent_to_phone?: string | null
          otp_verified?: boolean
          otp_verified_at?: string | null
          proposal_id?: string
          rejected_at?: string | null
          rejected_via_portal?: boolean
          rejection_reason_portal?: string | null
          token_expires_at?: string
          view_count?: number
          viewed_from_device?: string | null
          viewed_from_ip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "proposal_digital_acceptance_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: true
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_otp_log: {
        Row: {
          acceptance_id: string
          attempts_count: number
          created_at: string
          delivery_status: string | null
          expires_at: string
          id: string
          otp_hash: string
          phone: string
          proposal_id: string
          sent_at: string
          verified_at: string | null
          was_verified: boolean
        }
        Insert: {
          acceptance_id: string
          attempts_count?: number
          created_at?: string
          delivery_status?: string | null
          expires_at: string
          id?: string
          otp_hash: string
          phone: string
          proposal_id: string
          sent_at?: string
          verified_at?: string | null
          was_verified?: boolean
        }
        Update: {
          acceptance_id?: string
          attempts_count?: number
          created_at?: string
          delivery_status?: string | null
          expires_at?: string
          id?: string
          otp_hash?: string
          phone?: string
          proposal_id?: string
          sent_at?: string
          verified_at?: string | null
          was_verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "proposal_otp_log_acceptance_id_fkey"
            columns: ["acceptance_id"]
            isOneToOne: false
            referencedRelation: "proposal_digital_acceptance"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_otp_log_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_payment_schedule: {
        Row: {
          amount: number
          created_at: string
          custom_trigger_description: string | null
          due_days_after_trigger: number | null
          due_trigger: string
          escalation_sla_days: number
          expected_payment_date: string | null
          follow_up_count: number
          follow_up_date: string | null
          follow_up_note: string | null
          followup_sla_days: number
          id: string
          invoice_type: string | null
          milestone_name: string
          milestone_order: number
          notes: string | null
          percentage: number
          proposal_id: string
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          custom_trigger_description?: string | null
          due_days_after_trigger?: number | null
          due_trigger: string
          escalation_sla_days?: number
          expected_payment_date?: string | null
          follow_up_count?: number
          follow_up_date?: string | null
          follow_up_note?: string | null
          followup_sla_days?: number
          id?: string
          invoice_type?: string | null
          milestone_name: string
          milestone_order: number
          notes?: string | null
          percentage: number
          proposal_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          custom_trigger_description?: string | null
          due_days_after_trigger?: number | null
          due_trigger?: string
          escalation_sla_days?: number
          expected_payment_date?: string | null
          follow_up_count?: number
          follow_up_date?: string | null
          follow_up_note?: string | null
          followup_sla_days?: number
          id?: string
          invoice_type?: string | null
          milestone_name?: string
          milestone_order?: number
          notes?: string | null
          percentage?: number
          proposal_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_payment_schedule_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_revisions: {
        Row: {
          created_at: string
          gross_margin_pct: number
          id: string
          pdf_storage_path: string | null
          proposal_id: string
          revised_by: string
          revision_number: number
          revision_reason: string
          system_size_kwp: number
          total_amount: number
        }
        Insert: {
          created_at?: string
          gross_margin_pct: number
          id?: string
          pdf_storage_path?: string | null
          proposal_id: string
          revised_by: string
          revision_number: number
          revision_reason: string
          system_size_kwp: number
          total_amount: number
        }
        Update: {
          created_at?: string
          gross_margin_pct?: number
          id?: string
          pdf_storage_path?: string | null
          proposal_id?: string
          revised_by?: string
          revision_number?: number
          revision_reason?: string
          system_size_kwp?: number
          total_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "proposal_revisions_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_revisions_revised_by_fkey"
            columns: ["revised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_revisions_revised_by_fkey"
            columns: ["revised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_scenarios: {
        Row: {
          annual_kwh: number | null
          annual_savings: number | null
          created_at: string
          display_order: number
          id: string
          is_recommended: boolean
          notes: string | null
          payback_years: number | null
          proposal_id: string
          scenario_label: string
          system_size_kwp: number
          system_type: Database["public"]["Enums"]["system_type"]
          total_price: number
          updated_at: string
        }
        Insert: {
          annual_kwh?: number | null
          annual_savings?: number | null
          created_at?: string
          display_order?: number
          id?: string
          is_recommended?: boolean
          notes?: string | null
          payback_years?: number | null
          proposal_id: string
          scenario_label: string
          system_size_kwp: number
          system_type: Database["public"]["Enums"]["system_type"]
          total_price: number
          updated_at?: string
        }
        Update: {
          annual_kwh?: number | null
          annual_savings?: number | null
          created_at?: string
          display_order?: number
          id?: string
          is_recommended?: boolean
          notes?: string | null
          payback_years?: number | null
          proposal_id?: string
          scenario_label?: string
          system_size_kwp?: number
          system_type?: Database["public"]["Enums"]["system_type"]
          total_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_scenarios_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_scope_split: {
        Row: {
          builder_scope_notes: string | null
          builder_scope_value: number
          client_scope_notes: string | null
          client_scope_value: number
          created_at: string
          excluded_scope_notes: string | null
          id: string
          liability_notes: string | null
          proposal_id: string
          shiroi_supply_value: number
          shiroi_total: number
          shiroi_works_value: number
          updated_at: string
        }
        Insert: {
          builder_scope_notes?: string | null
          builder_scope_value?: number
          client_scope_notes?: string | null
          client_scope_value?: number
          created_at?: string
          excluded_scope_notes?: string | null
          id?: string
          liability_notes?: string | null
          proposal_id: string
          shiroi_supply_value?: number
          shiroi_total?: number
          shiroi_works_value?: number
          updated_at?: string
        }
        Update: {
          builder_scope_notes?: string | null
          builder_scope_value?: number
          client_scope_notes?: string | null
          client_scope_value?: number
          created_at?: string
          excluded_scope_notes?: string | null
          id?: string
          liability_notes?: string | null
          proposal_id?: string
          shiroi_supply_value?: number
          shiroi_total?: number
          shiroi_works_value?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_scope_split_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: true
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_share_tokens: {
        Row: {
          created_at: string | null
          created_by: string | null
          expires_at: string
          id: string
          last_viewed_at: string | null
          last_viewed_ip: string | null
          proposal_id: string
          token: string
          viewed_count: number
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          expires_at: string
          id?: string
          last_viewed_at?: string | null
          last_viewed_ip?: string | null
          proposal_id: string
          token: string
          viewed_count?: number
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          expires_at?: string
          id?: string
          last_viewed_at?: string | null
          last_viewed_ip?: string | null
          proposal_id?: string
          token?: string
          viewed_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "proposal_share_tokens_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_share_tokens_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_simulations: {
        Row: {
          annual_kwh: number
          annual_savings_yr1: number | null
          api_response_raw: Json | null
          azimuth_degrees: number
          created_at: string
          degradation_rate_pct: number | null
          id: string
          is_primary: boolean
          latitude: number
          longitude: number
          losses_pct: number
          monthly_kwh: number[]
          p50_annual_kwh: number | null
          p75_annual_kwh: number | null
          p90_annual_kwh: number | null
          payback_years: number | null
          proposal_id: string
          simulated_at: string
          simulation_source: string
          system_capacity_kw: number
          tariff_escalation_pct: number | null
          tariff_rate: number
          tilt_degrees: number
          year1_kwh: number | null
          year10_kwh: number | null
          year25_kwh: number | null
          year5_kwh: number | null
        }
        Insert: {
          annual_kwh: number
          annual_savings_yr1?: number | null
          api_response_raw?: Json | null
          azimuth_degrees?: number
          created_at?: string
          degradation_rate_pct?: number | null
          id?: string
          is_primary?: boolean
          latitude: number
          longitude: number
          losses_pct?: number
          monthly_kwh: number[]
          p50_annual_kwh?: number | null
          p75_annual_kwh?: number | null
          p90_annual_kwh?: number | null
          payback_years?: number | null
          proposal_id: string
          simulated_at?: string
          simulation_source: string
          system_capacity_kw: number
          tariff_escalation_pct?: number | null
          tariff_rate: number
          tilt_degrees?: number
          year1_kwh?: number | null
          year10_kwh?: number | null
          year25_kwh?: number | null
          year5_kwh?: number | null
        }
        Update: {
          annual_kwh?: number
          annual_savings_yr1?: number | null
          api_response_raw?: Json | null
          azimuth_degrees?: number
          created_at?: string
          degradation_rate_pct?: number | null
          id?: string
          is_primary?: boolean
          latitude?: number
          longitude?: number
          losses_pct?: number
          monthly_kwh?: number[]
          p50_annual_kwh?: number | null
          p75_annual_kwh?: number | null
          p90_annual_kwh?: number | null
          payback_years?: number | null
          proposal_id?: string
          simulated_at?: string
          simulation_source?: string
          system_capacity_kw?: number
          tariff_escalation_pct?: number | null
          tariff_rate?: number
          tilt_degrees?: number
          year1_kwh?: number | null
          year10_kwh?: number | null
          year25_kwh?: number | null
          year5_kwh?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "proposal_simulations_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposal_status_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          from_status: Database["public"]["Enums"]["proposal_status"] | null
          id: string
          proposal_id: string
          reason: string | null
          to_status: Database["public"]["Enums"]["proposal_status"]
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["proposal_status"] | null
          id?: string
          proposal_id: string
          reason?: string | null
          to_status: Database["public"]["Enums"]["proposal_status"]
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["proposal_status"] | null
          id?: string
          proposal_id?: string
          reason?: string | null
          to_status?: Database["public"]["Enums"]["proposal_status"]
        }
        Relationships: [
          {
            foreignKeyName: "proposal_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_status_history_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          }
          ]
      }
      proposals: {
        Row: {
          acceptance_method: string | null
          accepted_at: string | null
          accepted_by_name: string | null
          battery_brand: string | null
          battery_capacity_kwh: number | null
          battery_model: string | null
          created_at: string
          current_pdf_storage_path: string | null
          data_verified_at: string | null
          data_verified_by: string | null
          discount_amount: number
          financials_invalidated: boolean
          financials_invalidated_at: string | null
          financials_invalidated_reason: string | null
          gross_margin_amount: number
          gross_margin_pct: number
          gst_supply_amount: number
          gst_works_amount: number
          hubspot_deal_id: string | null
          id: string
          inverter_brand: string | null
          inverter_capacity_kw: number | null
          inverter_model: string | null
          is_budgetary: boolean
          lead_id: string
          margin_approval_required: boolean
          margin_approved_at: string | null
          margin_approved_by: string | null
          notes: string | null
          panel_brand: string | null
          panel_count: number | null
          panel_model: string | null
          panel_wattage: number | null
          prepared_by: string
          proposal_number: string
          rejected_at: string | null
          rejection_reason: string | null
          reviewed_by: string | null
          revision_number: number
          sent_at: string | null
          sent_to_customer_at: string | null
          shiroi_cost: number
          shiroi_revenue: number
          status: Database["public"]["Enums"]["proposal_status"]
          status_updated_at: string
          structure_type: string | null
          subtotal_supply: number
          subtotal_works: number
          system_size_kwp: number
          system_size_uncertain: boolean
          system_type: Database["public"]["Enums"]["system_type"]
          total_after_discount: number
          total_before_discount: number
          updated_at: string
          valid_until: string
          viewed_at: string | null
        }
        Insert: {
          acceptance_method?: string | null
          accepted_at?: string | null
          accepted_by_name?: string | null
          battery_brand?: string | null
          battery_capacity_kwh?: number | null
          battery_model?: string | null
          created_at?: string
          current_pdf_storage_path?: string | null
          data_verified_at?: string | null
          data_verified_by?: string | null
          discount_amount?: number
          financials_invalidated?: boolean
          financials_invalidated_at?: string | null
          financials_invalidated_reason?: string | null
          gross_margin_amount?: number
          gross_margin_pct?: number
          gst_supply_amount?: number
          gst_works_amount?: number
          hubspot_deal_id?: string | null
          id?: string
          inverter_brand?: string | null
          inverter_capacity_kw?: number | null
          inverter_model?: string | null
          is_budgetary?: boolean
          lead_id: string
          margin_approval_required?: boolean
          margin_approved_at?: string | null
          margin_approved_by?: string | null
          notes?: string | null
          panel_brand?: string | null
          panel_count?: number | null
          panel_model?: string | null
          panel_wattage?: number | null
          prepared_by: string
          proposal_number: string
          rejected_at?: string | null
          rejection_reason?: string | null
          reviewed_by?: string | null
          revision_number?: number
          sent_at?: string | null
          sent_to_customer_at?: string | null
          shiroi_cost?: number
          shiroi_revenue?: number
          status?: Database["public"]["Enums"]["proposal_status"]
          status_updated_at?: string
          structure_type?: string | null
          subtotal_supply?: number
          subtotal_works?: number
          system_size_kwp: number
          system_size_uncertain?: boolean
          system_type: Database["public"]["Enums"]["system_type"]
          total_after_discount?: number
          total_before_discount?: number
          updated_at?: string
          valid_until: string
          viewed_at?: string | null
        }
        Update: {
          acceptance_method?: string | null
          accepted_at?: string | null
          accepted_by_name?: string | null
          battery_brand?: string | null
          battery_capacity_kwh?: number | null
          battery_model?: string | null
          created_at?: string
          current_pdf_storage_path?: string | null
          data_verified_at?: string | null
          data_verified_by?: string | null
          discount_amount?: number
          financials_invalidated?: boolean
          financials_invalidated_at?: string | null
          financials_invalidated_reason?: string | null
          gross_margin_amount?: number
          gross_margin_pct?: number
          gst_supply_amount?: number
          gst_works_amount?: number
          hubspot_deal_id?: string | null
          id?: string
          inverter_brand?: string | null
          inverter_capacity_kw?: number | null
          inverter_model?: string | null
          is_budgetary?: boolean
          lead_id?: string
          margin_approval_required?: boolean
          margin_approved_at?: string | null
          margin_approved_by?: string | null
          notes?: string | null
          panel_brand?: string | null
          panel_count?: number | null
          panel_model?: string | null
          panel_wattage?: number | null
          prepared_by?: string
          proposal_number?: string
          rejected_at?: string | null
          rejection_reason?: string | null
          reviewed_by?: string | null
          revision_number?: number
          sent_at?: string | null
          sent_to_customer_at?: string | null
          shiroi_cost?: number
          shiroi_revenue?: number
          status?: Database["public"]["Enums"]["proposal_status"]
          status_updated_at?: string
          structure_type?: string | null
          subtotal_supply?: number
          subtotal_works?: number
          system_size_kwp?: number
          system_size_uncertain?: boolean
          system_type?: Database["public"]["Enums"]["system_type"]
          total_after_discount?: number
          total_before_discount?: number
          updated_at?: string
          valid_until?: string
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "proposals_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_margin_approved_by_fkey"
            columns: ["margin_approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_margin_approved_by_fkey"
            columns: ["margin_approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      purchase_order_amendments: {
        Row: {
          amended_by: string
          amendment_number: number
          created_at: string
          description: string
          id: string
          new_total: number
          pdf_storage_path: string | null
          previous_total: number
          purchase_order_id: string
        }
        Insert: {
          amended_by: string
          amendment_number: number
          created_at?: string
          description: string
          id?: string
          new_total: number
          pdf_storage_path?: string | null
          previous_total: number
          purchase_order_id: string
        }
        Update: {
          amended_by?: string
          amendment_number?: number
          created_at?: string
          description?: string
          id?: string
          new_total?: number
          pdf_storage_path?: string | null
          previous_total?: number
          purchase_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_amendments_amended_by_fkey"
            columns: ["amended_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_amendments_amended_by_fkey"
            columns: ["amended_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_amendments_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          }
          ]
      }
      purchase_order_items: {
        Row: {
          boq_item_id: string | null
          brand: string | null
          created_at: string
          gst_amount: number
          gst_rate: number
          hsn_code: string | null
          id: string
          item_category: string
          item_description: string
          line_number: number
          model: string | null
          price_book_id: string | null
          price_book_price: number | null
          price_variance_pct: number | null
          purchase_order_id: string
          quantity_delivered: number
          quantity_ordered: number
          quantity_pending: number
          rfq_quote_id: string | null
          total_price: number
          unit: string
          unit_price: number
          updated_at: string
        }
        Insert: {
          boq_item_id?: string | null
          brand?: string | null
          created_at?: string
          gst_amount: number
          gst_rate: number
          hsn_code?: string | null
          id?: string
          item_category: string
          item_description: string
          line_number: number
          model?: string | null
          price_book_id?: string | null
          price_book_price?: number | null
          price_variance_pct?: number | null
          purchase_order_id: string
          quantity_delivered?: number
          quantity_ordered: number
          quantity_pending?: number
          rfq_quote_id?: string | null
          total_price: number
          unit: string
          unit_price: number
          updated_at?: string
        }
        Update: {
          boq_item_id?: string | null
          brand?: string | null
          created_at?: string
          gst_amount?: number
          gst_rate?: number
          hsn_code?: string | null
          id?: string
          item_category?: string
          item_description?: string
          line_number?: number
          model?: string | null
          price_book_id?: string | null
          price_book_price?: number | null
          price_variance_pct?: number | null
          purchase_order_id?: string
          quantity_delivered?: number
          quantity_ordered?: number
          quantity_pending?: number
          rfq_quote_id?: string | null
          total_price?: number
          unit?: string
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_items_boq_item_id_fkey"
            columns: ["boq_item_id"]
            isOneToOne: false
            referencedRelation: "project_boq_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_price_book_id_fkey"
            columns: ["price_book_id"]
            isOneToOne: false
            referencedRelation: "price_book"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_rfq_quote_id_fkey"
            columns: ["rfq_quote_id"]
            isOneToOne: false
            referencedRelation: "rfq_quotes"
            referencedColumns: ["id"]
          }
        ]
      }
      purchase_orders: {
        Row: {
          acknowledged_at: string | null
          actual_delivery_date: string | null
          advance_block_overridden: boolean
          advance_block_override_by: string | null
          advance_block_override_note: string | null
          amount_outstanding: number
          amount_paid: number
          approval_rejection_reason: string | null
          approval_status: string
          approved_by: string | null
          created_at: string
          delivery_place: string | null
          dispatch_stage: string | null
          dispatched_at: string | null
          expected_delivery_date: string | null
          gst_amount: number
          id: string
          loi_issued: boolean
          loi_issued_at: string | null
          loi_storage_path: string | null
          notes: string | null
          payment_due_date: string | null
          payment_terms: string | null
          payment_terms_days: number
          pdf_storage_path: string | null
          po_date: string
          po_number: string
          prepared_by: string
          project_id: string | null
          requires_approval: boolean
          rfq_id: string | null
          sent_to_vendor_at: string | null
          sent_via_channels: string[]
          source: string
          status: string
          subtotal: number
          total_amount: number
          transport: string | null
          updated_at: string
          vendor_dispatch_date: string | null
          vendor_id: string | null
          vendor_name: string | null
          vendor_tracking_number: string | null
          zoho_po_id: string | null
        }
        Insert: {
          acknowledged_at?: string | null
          actual_delivery_date?: string | null
          advance_block_overridden?: boolean
          advance_block_override_by?: string | null
          advance_block_override_note?: string | null
          amount_outstanding?: number
          amount_paid?: number
          approval_rejection_reason?: string | null
          approval_status?: string
          approved_by?: string | null
          created_at?: string
          delivery_place?: string | null
          dispatch_stage?: string | null
          dispatched_at?: string | null
          expected_delivery_date?: string | null
          gst_amount?: number
          id?: string
          loi_issued?: boolean
          loi_issued_at?: string | null
          loi_storage_path?: string | null
          notes?: string | null
          payment_due_date?: string | null
          payment_terms?: string | null
          payment_terms_days?: number
          pdf_storage_path?: string | null
          po_date?: string
          po_number: string
          prepared_by: string
          project_id?: string | null
          requires_approval?: boolean
          rfq_id?: string | null
          sent_to_vendor_at?: string | null
          sent_via_channels?: string[]
          source?: string
          status?: string
          subtotal?: number
          total_amount?: number
          transport?: string | null
          updated_at?: string
          vendor_dispatch_date?: string | null
          vendor_id?: string | null
          vendor_name?: string | null
          vendor_tracking_number?: string | null
          zoho_po_id?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          actual_delivery_date?: string | null
          advance_block_overridden?: boolean
          advance_block_override_by?: string | null
          advance_block_override_note?: string | null
          amount_outstanding?: number
          amount_paid?: number
          approval_rejection_reason?: string | null
          approval_status?: string
          approved_by?: string | null
          created_at?: string
          delivery_place?: string | null
          dispatch_stage?: string | null
          dispatched_at?: string | null
          expected_delivery_date?: string | null
          gst_amount?: number
          id?: string
          loi_issued?: boolean
          loi_issued_at?: string | null
          loi_storage_path?: string | null
          notes?: string | null
          payment_due_date?: string | null
          payment_terms?: string | null
          payment_terms_days?: number
          pdf_storage_path?: string | null
          po_date?: string
          po_number?: string
          prepared_by?: string
          project_id?: string | null
          requires_approval?: boolean
          rfq_id?: string | null
          sent_to_vendor_at?: string | null
          sent_via_channels?: string[]
          source?: string
          status?: string
          subtotal?: number
          total_amount?: number
          transport?: string | null
          updated_at?: string
          vendor_dispatch_date?: string | null
          vendor_id?: string | null
          vendor_name?: string | null
          vendor_tracking_number?: string | null
          zoho_po_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_orders_advance_block_override_by_fkey"
            columns: ["advance_block_override_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_advance_block_override_by_fkey"
            columns: ["advance_block_override_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_prepared_by_fkey"
            columns: ["prepared_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      qc_gate_inspections: {
        Row: {
          approval_status: string | null
          approved_at: string | null
          approved_by: string | null
          checklist_items: Json
          conditional_notes: string | null
          created_at: string
          failure_notes: string | null
          gate_number: number
          id: string
          inspected_by: string
          inspection_date: string
          milestone_id: string | null
          overall_result: string
          payment_gate_unlocked: boolean
          payment_gate_unlocked_at: string | null
          pdf_storage_path: string | null
          photos_storage_path: string[] | null
          project_id: string
          reinspection_of_id: string | null
          remarks: string | null
          requires_reinspection: boolean
        }
        Insert: {
          approval_status?: string | null
          approved_at?: string | null
          approved_by?: string | null
          checklist_items?: Json
          conditional_notes?: string | null
          created_at?: string
          failure_notes?: string | null
          gate_number: number
          id?: string
          inspected_by: string
          inspection_date: string
          milestone_id?: string | null
          overall_result: string
          payment_gate_unlocked?: boolean
          payment_gate_unlocked_at?: string | null
          pdf_storage_path?: string | null
          photos_storage_path?: string[] | null
          project_id: string
          reinspection_of_id?: string | null
          remarks?: string | null
          requires_reinspection?: boolean
        }
        Update: {
          approval_status?: string | null
          approved_at?: string | null
          approved_by?: string | null
          checklist_items?: Json
          conditional_notes?: string | null
          created_at?: string
          failure_notes?: string | null
          gate_number?: number
          id?: string
          inspected_by?: string
          inspection_date?: string
          milestone_id?: string | null
          overall_result?: string
          payment_gate_unlocked?: boolean
          payment_gate_unlocked_at?: string | null
          pdf_storage_path?: string | null
          photos_storage_path?: string[] | null
          project_id?: string
          reinspection_of_id?: string | null
          remarks?: string | null
          requires_reinspection?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "qc_gate_inspections_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_gate_inspections_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_gate_inspections_inspected_by_fkey"
            columns: ["inspected_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_gate_inspections_inspected_by_fkey"
            columns: ["inspected_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_gate_inspections_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "project_milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_gate_inspections_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_gate_inspections_reinspection_of_id_fkey"
            columns: ["reinspection_of_id"]
            isOneToOne: false
            referencedRelation: "qc_gate_inspections"
            referencedColumns: ["id"]
          }
        ]
      }
      qc_non_conformance_reports: {
        Row: {
          assigned_to: string | null
          corrective_action: string
          created_at: string
          due_date: string | null
          id: string
          issue_description: string
          ncr_number: string
          pdf_storage_path: string | null
          project_id: string
          qc_inspection_id: string
          raised_by: string
          resolution_notes: string | null
          resolved: boolean
          resolved_at: string | null
          resolved_by: string | null
          root_cause: string | null
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          corrective_action: string
          created_at?: string
          due_date?: string | null
          id?: string
          issue_description: string
          ncr_number: string
          pdf_storage_path?: string | null
          project_id: string
          qc_inspection_id: string
          raised_by: string
          resolution_notes?: string | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          root_cause?: string | null
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          corrective_action?: string
          created_at?: string
          due_date?: string | null
          id?: string
          issue_description?: string
          ncr_number?: string
          pdf_storage_path?: string | null
          project_id?: string
          qc_inspection_id?: string
          raised_by?: string
          resolution_notes?: string | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          root_cause?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "qc_non_conformance_reports_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_non_conformance_reports_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_non_conformance_reports_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_non_conformance_reports_qc_inspection_id_fkey"
            columns: ["qc_inspection_id"]
            isOneToOne: false
            referencedRelation: "qc_gate_inspections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_non_conformance_reports_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_non_conformance_reports_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_non_conformance_reports_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_non_conformance_reports_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      qc_photo_findings: {
        Row: {
          ai_description: string
          ai_model: string
          ai_suggested_action: string | null
          ai_tokens_used: number | null
          confidence_score: number
          created_at: string
          finding_type: string
          id: string
          milestone_photo_id: string
          pm_decision: string | null
          pm_notes: string | null
          pm_reviewed_at: string | null
          pm_reviewed_by: string | null
          project_id: string
          severity: string
        }
        Insert: {
          ai_description: string
          ai_model: string
          ai_suggested_action?: string | null
          ai_tokens_used?: number | null
          confidence_score: number
          created_at?: string
          finding_type: string
          id?: string
          milestone_photo_id: string
          pm_decision?: string | null
          pm_notes?: string | null
          pm_reviewed_at?: string | null
          pm_reviewed_by?: string | null
          project_id: string
          severity: string
        }
        Update: {
          ai_description?: string
          ai_model?: string
          ai_suggested_action?: string | null
          ai_tokens_used?: number | null
          confidence_score?: number
          created_at?: string
          finding_type?: string
          id?: string
          milestone_photo_id?: string
          pm_decision?: string | null
          pm_notes?: string | null
          pm_reviewed_at?: string | null
          pm_reviewed_by?: string | null
          project_id?: string
          severity?: string
        }
        Relationships: [
          {
            foreignKeyName: "qc_photo_findings_milestone_photo_id_fkey"
            columns: ["milestone_photo_id"]
            isOneToOne: false
            referencedRelation: "milestone_photos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_photo_findings_pm_reviewed_by_fkey"
            columns: ["pm_reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "qc_photo_findings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      rag_chunks: {
        Row: {
          chunk_index: number
          content: string
          content_hash: string
          created_at: string
          embedding: string
          embedding_dim: number
          embedding_model: string
          heading_path: string[] | null
          id: string
          last_indexed_at: string
          metadata: Json
          source_id: string | null
          source_path: string
          source_type: string
        }
        Insert: {
          chunk_index: number
          content: string
          content_hash: string
          created_at?: string
          embedding: string
          embedding_dim?: number
          embedding_model?: string
          heading_path?: string[] | null
          id?: string
          last_indexed_at?: string
          metadata?: Json
          source_id?: string | null
          source_path: string
          source_type: string
        }
        Update: {
          chunk_index?: number
          content?: string
          content_hash?: string
          created_at?: string
          embedding?: string
          embedding_dim?: number
          embedding_model?: string
          heading_path?: string[] | null
          id?: string
          last_indexed_at?: string
          metadata?: Json
          source_id?: string | null
          source_path?: string
          source_type?: string
        }
        Relationships: []
      }
      rag_ingest_state: {
        Row: {
          chunks_indexed: number
          last_error: string | null
          last_ingested_at: string
          last_run_status: string
          last_synced_row_id: string | null
          source_type: string
          updated_at: string
        }
        Insert: {
          chunks_indexed?: number
          last_error?: string | null
          last_ingested_at?: string
          last_run_status?: string
          last_synced_row_id?: string | null
          source_type: string
          updated_at?: string
        }
        Update: {
          chunks_indexed?: number
          last_error?: string | null
          last_ingested_at?: string
          last_run_status?: string
          last_synced_row_id?: string | null
          source_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      rag_query_log: {
        Row: {
          ai_answer: string | null
          ai_model: string
          ai_tokens_in: number | null
          ai_tokens_out: number | null
          caller_id: string | null
          caller_role: string | null
          created_at: string
          id: string
          latency_ms: number | null
          query_text: string
          retrieved_chunk_ids: string[]
          thumbs_down_count: number
          thumbs_up_count: number
        }
        Insert: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Update: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text?: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "rag_query_log_caller_id_fkey"
            columns: ["caller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      rag_query_log_default: {
        Row: {
          ai_answer: string | null
          ai_model: string
          ai_tokens_in: number | null
          ai_tokens_out: number | null
          caller_id: string | null
          caller_role: string | null
          created_at: string
          id: string
          latency_ms: number | null
          query_text: string
          retrieved_chunk_ids: string[]
          thumbs_down_count: number
          thumbs_up_count: number
        }
        Insert: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Update: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text?: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Relationships: []
      }
      rag_query_log_unpartitioned_backup: {
        Row: {
          ai_answer: string | null
          ai_model: string
          ai_tokens_in: number | null
          ai_tokens_out: number | null
          caller_id: string | null
          caller_role: string | null
          created_at: string
          id: string
          latency_ms: number | null
          query_text: string
          retrieved_chunk_ids: string[]
          thumbs_down_count: number
          thumbs_up_count: number
        }
        Insert: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Update: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text?: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "rag_query_log_caller_id_fkey"
            columns: ["caller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      rag_query_log_y2026m06: {
        Row: {
          ai_answer: string | null
          ai_model: string
          ai_tokens_in: number | null
          ai_tokens_out: number | null
          caller_id: string | null
          caller_role: string | null
          created_at: string
          id: string
          latency_ms: number | null
          query_text: string
          retrieved_chunk_ids: string[]
          thumbs_down_count: number
          thumbs_up_count: number
        }
        Insert: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Update: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text?: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Relationships: []
      }
      rag_query_log_y2026m07: {
        Row: {
          ai_answer: string | null
          ai_model: string
          ai_tokens_in: number | null
          ai_tokens_out: number | null
          caller_id: string | null
          caller_role: string | null
          created_at: string
          id: string
          latency_ms: number | null
          query_text: string
          retrieved_chunk_ids: string[]
          thumbs_down_count: number
          thumbs_up_count: number
        }
        Insert: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Update: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text?: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Relationships: []
      }
      rag_query_log_y2026m08: {
        Row: {
          ai_answer: string | null
          ai_model: string
          ai_tokens_in: number | null
          ai_tokens_out: number | null
          caller_id: string | null
          caller_role: string | null
          created_at: string
          id: string
          latency_ms: number | null
          query_text: string
          retrieved_chunk_ids: string[]
          thumbs_down_count: number
          thumbs_up_count: number
        }
        Insert: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Update: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text?: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Relationships: []
      }
      rag_query_log_y2026m09: {
        Row: {
          ai_answer: string | null
          ai_model: string
          ai_tokens_in: number | null
          ai_tokens_out: number | null
          caller_id: string | null
          caller_role: string | null
          created_at: string
          id: string
          latency_ms: number | null
          query_text: string
          retrieved_chunk_ids: string[]
          thumbs_down_count: number
          thumbs_up_count: number
        }
        Insert: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Update: {
          ai_answer?: string | null
          ai_model?: string
          ai_tokens_in?: number | null
          ai_tokens_out?: number | null
          caller_id?: string | null
          caller_role?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          query_text?: string
          retrieved_chunk_ids?: string[]
          thumbs_down_count?: number
          thumbs_up_count?: number
        }
        Relationships: []
      }
      recon_sheet_projects: {
        Row: {
          actual_cost: number | null
          id: string
          imported_at: string
          location: string | null
          name: string
          name_norm: string
          profit_rs: number | null
          project_cost: number | null
          sheet_no: number | null
          sheet_year: number | null
          size_kwp: number | null
          status: string | null
        }
        Insert: {
          actual_cost?: number | null
          id?: string
          imported_at?: string
          location?: string | null
          name: string
          name_norm: string
          profit_rs?: number | null
          project_cost?: number | null
          sheet_no?: number | null
          sheet_year?: number | null
          size_kwp?: number | null
          status?: string | null
        }
        Update: {
          actual_cost?: number | null
          id?: string
          imported_at?: string
          location?: string | null
          name?: string
          name_norm?: string
          profit_rs?: number | null
          project_cost?: number | null
          sheet_no?: number | null
          sheet_year?: number | null
          size_kwp?: number | null
          status?: string | null
        }
        Relationships: []
      }
      reconciliation_discrepancies: {
        Row: {
          difference: number | null
          discovered_at: string
          discovered_date: string
          entity_ref: string
          entity_type: Database["public"]["Enums"]["reconciliation_entity_type"]
          erp_value: number
          id: string
          metric: string
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: Database["public"]["Enums"]["reconciliation_status"]
          zoho_value: number
        }
        Insert: {
          difference?: number | null
          discovered_at?: string
          discovered_date?: string
          entity_ref: string
          entity_type: Database["public"]["Enums"]["reconciliation_entity_type"]
          erp_value: number
          id?: string
          metric: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["reconciliation_status"]
          zoho_value: number
        }
        Update: {
          difference?: number | null
          discovered_at?: string
          discovered_date?: string
          entity_ref?: string
          entity_type?: Database["public"]["Enums"]["reconciliation_entity_type"]
          erp_value?: number
          id?: string
          metric?: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["reconciliation_status"]
          zoho_value?: number
        }
        Relationships: [
          {
            foreignKeyName: "reconciliation_discrepancies_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reconciliation_discrepancies_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      record_audit_log: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          ip_address: string | null
          new_values: Json | null
          operation: string
          previous_values: Json | null
          record_id: string
          session_id: string | null
          table_name: string
          user_agent: string | null
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation: string
          previous_values?: Json | null
          record_id: string
          session_id?: string | null
          table_name: string
          user_agent?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation?: string
          previous_values?: Json | null
          record_id?: string
          session_id?: string | null
          table_name?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "record_audit_log_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      record_audit_log_default: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          ip_address: string | null
          new_values: Json | null
          operation: string
          previous_values: Json | null
          record_id: string
          session_id: string | null
          table_name: string
          user_agent: string | null
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation: string
          previous_values?: Json | null
          record_id: string
          session_id?: string | null
          table_name: string
          user_agent?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation?: string
          previous_values?: Json | null
          record_id?: string
          session_id?: string | null
          table_name?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      record_audit_log_unpartitioned_backup: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          ip_address: string | null
          new_values: Json | null
          operation: string
          previous_values: Json | null
          record_id: string
          session_id: string | null
          table_name: string
          user_agent: string | null
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation: string
          previous_values?: Json | null
          record_id: string
          session_id?: string | null
          table_name: string
          user_agent?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation?: string
          previous_values?: Json | null
          record_id?: string
          session_id?: string | null
          table_name?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "record_audit_log_unpartitioned_backup_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      record_audit_log_y2026m06: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          ip_address: string | null
          new_values: Json | null
          operation: string
          previous_values: Json | null
          record_id: string
          session_id: string | null
          table_name: string
          user_agent: string | null
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation: string
          previous_values?: Json | null
          record_id: string
          session_id?: string | null
          table_name: string
          user_agent?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation?: string
          previous_values?: Json | null
          record_id?: string
          session_id?: string | null
          table_name?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      record_audit_log_y2026m07: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          ip_address: string | null
          new_values: Json | null
          operation: string
          previous_values: Json | null
          record_id: string
          session_id: string | null
          table_name: string
          user_agent: string | null
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation: string
          previous_values?: Json | null
          record_id: string
          session_id?: string | null
          table_name: string
          user_agent?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation?: string
          previous_values?: Json | null
          record_id?: string
          session_id?: string | null
          table_name?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      record_audit_log_y2026m08: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          ip_address: string | null
          new_values: Json | null
          operation: string
          previous_values: Json | null
          record_id: string
          session_id: string | null
          table_name: string
          user_agent: string | null
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation: string
          previous_values?: Json | null
          record_id: string
          session_id?: string | null
          table_name: string
          user_agent?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation?: string
          previous_values?: Json | null
          record_id?: string
          session_id?: string | null
          table_name?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      record_audit_log_y2026m09: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          ip_address: string | null
          new_values: Json | null
          operation: string
          previous_values: Json | null
          record_id: string
          session_id: string | null
          table_name: string
          user_agent: string | null
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation: string
          previous_values?: Json | null
          record_id: string
          session_id?: string | null
          table_name: string
          user_agent?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          operation?: string
          previous_values?: Json | null
          record_id?: string
          session_id?: string | null
          table_name?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      referral_payouts: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          base_amount: number
          channel_partner_id: string
          commission_amount: number
          commission_pct: number
          created_at: string | null
          id: string
          lead_id: string
          notes: string | null
          paid_at: string | null
          payment_reference: string | null
          project_id: string | null
          status: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          base_amount: number
          channel_partner_id: string
          commission_amount: number
          commission_pct?: number
          created_at?: string | null
          id?: string
          lead_id: string
          notes?: string | null
          paid_at?: string | null
          payment_reference?: string | null
          project_id?: string | null
          status?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          base_amount?: number
          channel_partner_id?: string
          commission_amount?: number
          commission_pct?: number
          created_at?: string | null
          id?: string
          lead_id?: string
          notes?: string | null
          paid_at?: string | null
          payment_reference?: string | null
          project_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_payouts_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_payouts_channel_partner_id_fkey"
            columns: ["channel_partner_id"]
            isOneToOne: false
            referencedRelation: "channel_partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_payouts_channel_partner_id_fkey"
            columns: ["channel_partner_id"]
            isOneToOne: false
            referencedRelation: "channel_partners_safe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_payouts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_payouts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      referral_rewards: {
        Row: {
          amount: number
          created_at: string
          id: string
          lead_referral_id: string
          net_paid: number
          paid_at: string
          paid_by: string
          payment_method: string | null
          payment_reference: string | null
          reward_letter_storage_path: string | null
          tds_deducted: number
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          lead_referral_id: string
          net_paid: number
          paid_at?: string
          paid_by: string
          payment_method?: string | null
          payment_reference?: string | null
          reward_letter_storage_path?: string | null
          tds_deducted?: number
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          lead_referral_id?: string
          net_paid?: number
          paid_at?: string
          paid_by?: string
          payment_method?: string | null
          payment_reference?: string | null
          reward_letter_storage_path?: string | null
          tds_deducted?: number
        }
        Relationships: [
          {
            foreignKeyName: "referral_rewards_lead_referral_id_fkey"
            columns: ["lead_referral_id"]
            isOneToOne: false
            referencedRelation: "lead_referrals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_rewards_paid_by_fkey"
            columns: ["paid_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_rewards_paid_by_fkey"
            columns: ["paid_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      regulatory_ecosystem_contacts: {
        Row: {
          career_status: string
          contact_type: string
          created_at: string
          designation: string
          email: string | null
          full_name: string
          id: string
          is_active: boolean
          jurisdiction_area: string | null
          known_by: string | null
          notes: string | null
          office_address: string | null
          organisation: string
          phone: string | null
          relationship_quality: string | null
          replacement_contact_id: string | null
          transfer_noted_at: string | null
          updated_at: string
        }
        Insert: {
          career_status?: string
          contact_type: string
          created_at?: string
          designation: string
          email?: string | null
          full_name: string
          id?: string
          is_active?: boolean
          jurisdiction_area?: string | null
          known_by?: string | null
          notes?: string | null
          office_address?: string | null
          organisation: string
          phone?: string | null
          relationship_quality?: string | null
          replacement_contact_id?: string | null
          transfer_noted_at?: string | null
          updated_at?: string
        }
        Update: {
          career_status?: string
          contact_type?: string
          created_at?: string
          designation?: string
          email?: string | null
          full_name?: string
          id?: string
          is_active?: boolean
          jurisdiction_area?: string | null
          known_by?: string | null
          notes?: string | null
          office_address?: string | null
          organisation?: string
          phone?: string | null
          relationship_quality?: string | null
          replacement_contact_id?: string | null
          transfer_noted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "regulatory_ecosystem_contacts_known_by_fkey"
            columns: ["known_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "regulatory_ecosystem_contacts_known_by_fkey"
            columns: ["known_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "regulatory_ecosystem_contacts_replacement_contact_id_fkey"
            columns: ["replacement_contact_id"]
            isOneToOne: false
            referencedRelation: "regulatory_ecosystem_contacts"
            referencedColumns: ["id"]
          }
        ]
      }
      rfq_awards: {
        Row: {
          awarded_at: string
          awarded_by: string
          id: string
          override_reason: string | null
          purchase_order_id: string | null
          rfq_id: string
          rfq_item_id: string
          was_auto_selected: boolean
          winning_invitation_id: string
        }
        Insert: {
          awarded_at?: string
          awarded_by: string
          id?: string
          override_reason?: string | null
          purchase_order_id?: string | null
          rfq_id: string
          rfq_item_id: string
          was_auto_selected?: boolean
          winning_invitation_id: string
        }
        Update: {
          awarded_at?: string
          awarded_by?: string
          id?: string
          override_reason?: string | null
          purchase_order_id?: string | null
          rfq_id?: string
          rfq_item_id?: string
          was_auto_selected?: boolean
          winning_invitation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rfq_awards_awarded_by_fkey"
            columns: ["awarded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_awards_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_awards_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_awards_rfq_item_id_fkey"
            columns: ["rfq_item_id"]
            isOneToOne: true
            referencedRelation: "rfq_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_awards_winning_invitation_id_fkey"
            columns: ["winning_invitation_id"]
            isOneToOne: false
            referencedRelation: "rfq_invitations"
            referencedColumns: ["id"]
          }
        ]
      }
      rfq_invitations: {
        Row: {
          access_token: string
          created_at: string
          excel_file_path: string | null
          expires_at: string
          id: string
          rfq_id: string
          sent_at: string | null
          sent_via_channels: string[]
          status: string
          submission_mode: string | null
          submitted_at: string | null
          submitted_by_user_id: string | null
          updated_at: string
          vendor_id: string
          viewed_at: string | null
        }
        Insert: {
          access_token?: string
          created_at?: string
          excel_file_path?: string | null
          expires_at: string
          id?: string
          rfq_id: string
          sent_at?: string | null
          sent_via_channels?: string[]
          status?: string
          submission_mode?: string | null
          submitted_at?: string | null
          submitted_by_user_id?: string | null
          updated_at?: string
          vendor_id: string
          viewed_at?: string | null
        }
        Update: {
          access_token?: string
          created_at?: string
          excel_file_path?: string | null
          expires_at?: string
          id?: string
          rfq_id?: string
          sent_at?: string | null
          sent_via_channels?: string[]
          status?: string
          submission_mode?: string | null
          submitted_at?: string | null
          submitted_by_user_id?: string | null
          updated_at?: string
          vendor_id?: string
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rfq_invitations_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_invitations_submitted_by_user_id_fkey"
            columns: ["submitted_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_invitations_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      rfq_items: {
        Row: {
          boq_item_id: string
          created_at: string
          id: string
          item_category: string
          item_description: string
          price_book_rate: number | null
          quantity: number
          rfq_id: string
          unit: string
        }
        Insert: {
          boq_item_id: string
          created_at?: string
          id?: string
          item_category: string
          item_description: string
          price_book_rate?: number | null
          quantity: number
          rfq_id: string
          unit: string
        }
        Update: {
          boq_item_id?: string
          created_at?: string
          id?: string
          item_category?: string
          item_description?: string
          price_book_rate?: number | null
          quantity?: number
          rfq_id?: string
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "rfq_items_boq_item_id_fkey"
            columns: ["boq_item_id"]
            isOneToOne: false
            referencedRelation: "project_boq_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_items_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          }
        ]
      }
      rfq_quotes: {
        Row: {
          created_at: string
          delivery_period_days: number
          gst_rate: number
          id: string
          notes: string | null
          payment_terms: string
          rfq_invitation_id: string
          rfq_item_id: string
          total_price: number
          unit_price: number
        }
        Insert: {
          created_at?: string
          delivery_period_days: number
          gst_rate?: number
          id?: string
          notes?: string | null
          payment_terms: string
          rfq_invitation_id: string
          rfq_item_id: string
          total_price: number
          unit_price: number
        }
        Update: {
          created_at?: string
          delivery_period_days?: number
          gst_rate?: number
          id?: string
          notes?: string | null
          payment_terms?: string
          rfq_invitation_id?: string
          rfq_item_id?: string
          total_price?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "rfq_quotes_rfq_invitation_id_fkey"
            columns: ["rfq_invitation_id"]
            isOneToOne: false
            referencedRelation: "rfq_invitations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_quotes_rfq_item_id_fkey"
            columns: ["rfq_item_id"]
            isOneToOne: false
            referencedRelation: "rfq_items"
            referencedColumns: ["id"]
          }
        ]
      }
      rfq_requests: {
        Row: {
          created_at: string
          description: string
          id: string
          item_category: string
          notes: string | null
          project_id: string
          quantity: number
          raised_by: string
          required_by_date: string | null
          rfq_number: string
          selected_po_id: string | null
          selected_vendor_id: string | null
          status: string
          unit: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description: string
          id?: string
          item_category: string
          notes?: string | null
          project_id: string
          quantity: number
          raised_by: string
          required_by_date?: string | null
          rfq_number: string
          selected_po_id?: string | null
          selected_vendor_id?: string | null
          status?: string
          unit: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          item_category?: string
          notes?: string | null
          project_id?: string
          quantity?: number
          raised_by?: string
          required_by_date?: string | null
          rfq_number?: string
          selected_po_id?: string | null
          selected_vendor_id?: string | null
          status?: string
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rfq_requests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_requests_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_requests_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_requests_selected_po_id_fkey"
            columns: ["selected_po_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_requests_selected_vendor_id_fkey"
            columns: ["selected_vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      rfq_responses: {
        Row: {
          created_at: string
          gst_included: boolean
          id: string
          is_selected: boolean
          lead_time_days: number | null
          notes: string | null
          quote_document_path: string | null
          quoted_price: number
          quoted_unit: string
          received_at: string
          rfq_id: string
          validity_days: number | null
          vendor_id: string
        }
        Insert: {
          created_at?: string
          gst_included?: boolean
          id?: string
          is_selected?: boolean
          lead_time_days?: number | null
          notes?: string | null
          quote_document_path?: string | null
          quoted_price: number
          quoted_unit: string
          received_at?: string
          rfq_id: string
          validity_days?: number | null
          vendor_id: string
        }
        Update: {
          created_at?: string
          gst_included?: boolean
          id?: string
          is_selected?: boolean
          lead_time_days?: number | null
          notes?: string | null
          quote_document_path?: string | null
          quoted_price?: number
          quoted_unit?: string
          received_at?: string
          rfq_id?: string
          validity_days?: number | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rfq_responses_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfq_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_responses_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      rfqs: {
        Row: {
          created_at: string
          created_by: string
          deadline: string
          id: string
          notes: string | null
          project_id: string
          rfq_number: string
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          deadline: string
          id?: string
          notes?: string | null
          project_id: string
          rfq_number?: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          deadline?: string
          id?: string
          notes?: string | null
          project_id?: string
          rfq_number?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rfqs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfqs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      salary_benchmarks: {
        Row: {
          designation: string | null
          id: string
          market_median: number
          market_p25: number | null
          market_p75: number | null
          role: string
          source: string | null
          updated_at: string | null
        }
        Insert: {
          designation?: string | null
          id?: string
          market_median: number
          market_p25?: number | null
          market_p75?: number | null
          role: string
          source?: string | null
          updated_at?: string | null
        }
        Update: {
          designation?: string | null
          id?: string
          market_median?: number
          market_p25?: number | null
          market_p75?: number | null
          role?: string
          source?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      salary_increment_history: {
        Row: {
          approved_by: string
          created_at: string
          effective_date: string
          employee_id: string
          id: string
          increment_amount: number
          increment_pct: number
          increment_type: string
          new_compensation_id: string
          new_ctc_annual: number
          old_compensation_id: string
          old_ctc_annual: number
          reason: string | null
        }
        Insert: {
          approved_by: string
          created_at?: string
          effective_date: string
          employee_id: string
          id?: string
          increment_amount: number
          increment_pct: number
          increment_type: string
          new_compensation_id: string
          new_ctc_annual: number
          old_compensation_id: string
          old_ctc_annual: number
          reason?: string | null
        }
        Update: {
          approved_by?: string
          created_at?: string
          effective_date?: string
          employee_id?: string
          id?: string
          increment_amount?: number
          increment_pct?: number
          increment_type?: string
          new_compensation_id?: string
          new_ctc_annual?: number
          old_compensation_id?: string
          old_ctc_annual?: number
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "salary_increment_history_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_increment_history_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_increment_history_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_increment_history_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_increment_history_new_compensation_id_fkey"
            columns: ["new_compensation_id"]
            isOneToOne: false
            referencedRelation: "employee_compensation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_increment_history_old_compensation_id_fkey"
            columns: ["old_compensation_id"]
            isOneToOne: false
            referencedRelation: "employee_compensation"
            referencedColumns: ["id"]
          }
        ]
      }
      sales_territories: {
        Row: {
          active: boolean
          cities: string[]
          created_at: string
          default_assignee_employee_id: string | null
          id: string
          segment: string | null
          territory_name: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          cities?: string[]
          created_at?: string
          default_assignee_employee_id?: string | null
          id?: string
          segment?: string | null
          territory_name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          cities?: string[]
          created_at?: string
          default_assignee_employee_id?: string | null
          id?: string
          segment?: string | null
          territory_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_territories_default_assignee_employee_id_fkey"
            columns: ["default_assignee_employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_territories_default_assignee_employee_id_fkey"
            columns: ["default_assignee_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      site_photos: {
        Row: {
          caption: string | null
          captured_at: string | null
          created_at: string
          daily_report_id: string | null
          file_name: string
          file_size_bytes: number | null
          gate_verified: boolean
          gate_verified_at: string | null
          gate_verified_by: string | null
          gps_accuracy_meters: number | null
          gps_latitude: number | null
          gps_longitude: number | null
          id: string
          is_gate_photo: boolean
          lead_id: string | null
          milestone_reference: string | null
          mime_type: string | null
          photo_type: string
          project_id: string | null
          storage_path: string
          sync_status: string
          uploaded_by: string
        }
        Insert: {
          caption?: string | null
          captured_at?: string | null
          created_at?: string
          daily_report_id?: string | null
          file_name: string
          file_size_bytes?: number | null
          gate_verified?: boolean
          gate_verified_at?: string | null
          gate_verified_by?: string | null
          gps_accuracy_meters?: number | null
          gps_latitude?: number | null
          gps_longitude?: number | null
          id?: string
          is_gate_photo?: boolean
          lead_id?: string | null
          milestone_reference?: string | null
          mime_type?: string | null
          photo_type: string
          project_id?: string | null
          storage_path: string
          sync_status?: string
          uploaded_by: string
        }
        Update: {
          caption?: string | null
          captured_at?: string | null
          created_at?: string
          daily_report_id?: string | null
          file_name?: string
          file_size_bytes?: number | null
          gate_verified?: boolean
          gate_verified_at?: string | null
          gate_verified_by?: string | null
          gps_accuracy_meters?: number | null
          gps_latitude?: number | null
          gps_longitude?: number | null
          id?: string
          is_gate_photo?: boolean
          lead_id?: string | null
          milestone_reference?: string | null
          mime_type?: string | null
          photo_type?: string
          project_id?: string | null
          storage_path?: string
          sync_status?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_photos_daily_report_id_fkey"
            columns: ["daily_report_id"]
            isOneToOne: false
            referencedRelation: "daily_site_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_photos_gate_verified_by_fkey"
            columns: ["gate_verified_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_photos_gate_verified_by_fkey"
            columns: ["gate_verified_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_photos_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_photos_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_photos_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_photos_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      site_report_corrections: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          corrected_value: string
          correction_reason: string
          created_at: string
          field_corrected: string
          id: string
          original_report_id: string
          original_value: string
          project_id: string
          rejected_reason: string | null
          requested_by: string
          status: string
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          corrected_value: string
          correction_reason: string
          created_at?: string
          field_corrected: string
          id?: string
          original_report_id: string
          original_value: string
          project_id: string
          rejected_reason?: string | null
          requested_by: string
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          corrected_value?: string
          correction_reason?: string
          created_at?: string
          field_corrected?: string
          id?: string
          original_report_id?: string
          original_value?: string
          project_id?: string
          rejected_reason?: string | null
          requested_by?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_report_corrections_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_report_corrections_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_report_corrections_original_report_id_fkey"
            columns: ["original_report_id"]
            isOneToOne: false
            referencedRelation: "daily_site_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_report_corrections_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_report_corrections_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_report_corrections_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      stock_pieces: {
        Row: {
          brand: string | null
          condition: string
          created_at: string
          current_length_m: number | null
          current_location: string
          dc_item_id: string | null
          grn_id: string | null
          id: string
          installed_at: string | null
          installed_at_project_id: string | null
          installed_by: string | null
          is_cut_length: boolean
          is_scrap: boolean
          item_category: string
          item_description: string
          minimum_usable_length_m: number | null
          model: string | null
          notes: string | null
          original_length_m: number | null
          project_id: string | null
          purchase_order_id: string | null
          scrap_reason: string | null
          scrapped_at: string | null
          serial_number: string | null
          unit_cost: number | null
          updated_at: string
          warehouse_location: string | null
        }
        Insert: {
          brand?: string | null
          condition?: string
          created_at?: string
          current_length_m?: number | null
          current_location: string
          dc_item_id?: string | null
          grn_id?: string | null
          id?: string
          installed_at?: string | null
          installed_at_project_id?: string | null
          installed_by?: string | null
          is_cut_length?: boolean
          is_scrap?: boolean
          item_category: string
          item_description: string
          minimum_usable_length_m?: number | null
          model?: string | null
          notes?: string | null
          original_length_m?: number | null
          project_id?: string | null
          purchase_order_id?: string | null
          scrap_reason?: string | null
          scrapped_at?: string | null
          serial_number?: string | null
          unit_cost?: number | null
          updated_at?: string
          warehouse_location?: string | null
        }
        Update: {
          brand?: string | null
          condition?: string
          created_at?: string
          current_length_m?: number | null
          current_location?: string
          dc_item_id?: string | null
          grn_id?: string | null
          id?: string
          installed_at?: string | null
          installed_at_project_id?: string | null
          installed_by?: string | null
          is_cut_length?: boolean
          is_scrap?: boolean
          item_category?: string
          item_description?: string
          minimum_usable_length_m?: number | null
          model?: string | null
          notes?: string | null
          original_length_m?: number | null
          project_id?: string | null
          purchase_order_id?: string | null
          scrap_reason?: string | null
          scrapped_at?: string | null
          serial_number?: string | null
          unit_cost?: number | null
          updated_at?: string
          warehouse_location?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_pieces_dc_item_id_fkey"
            columns: ["dc_item_id"]
            isOneToOne: false
            referencedRelation: "vendor_delivery_challan_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_pieces_grn_id_fkey"
            columns: ["grn_id"]
            isOneToOne: false
            referencedRelation: "goods_receipt_notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_pieces_installed_at_project_id_fkey"
            columns: ["installed_at_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_pieces_installed_by_fkey"
            columns: ["installed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_pieces_installed_by_fkey"
            columns: ["installed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_pieces_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_pieces_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          }
          ]
      }
      stock_replacement_history: {
        Row: {
          cost_borne_by: string
          created_at: string
          id: string
          notes: string | null
          original_piece_id: string
          project_id: string
          replaced_by: string
          replacement_cost: number
          replacement_date: string
          replacement_piece_id: string
          replacement_reason: string
          warranty_claim_id: string | null
        }
        Insert: {
          cost_borne_by: string
          created_at?: string
          id?: string
          notes?: string | null
          original_piece_id: string
          project_id: string
          replaced_by: string
          replacement_cost?: number
          replacement_date?: string
          replacement_piece_id: string
          replacement_reason: string
          warranty_claim_id?: string | null
        }
        Update: {
          cost_borne_by?: string
          created_at?: string
          id?: string
          notes?: string | null
          original_piece_id?: string
          project_id?: string
          replaced_by?: string
          replacement_cost?: number
          replacement_date?: string
          replacement_piece_id?: string
          replacement_reason?: string
          warranty_claim_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_replacement_history_original_piece_id_fkey"
            columns: ["original_piece_id"]
            isOneToOne: false
            referencedRelation: "stock_pieces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_replacement_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_replacement_history_replaced_by_fkey"
            columns: ["replaced_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_replacement_history_replaced_by_fkey"
            columns: ["replaced_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_replacement_history_replacement_piece_id_fkey"
            columns: ["replacement_piece_id"]
            isOneToOne: false
            referencedRelation: "stock_pieces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_replacement_history_warranty_claim_id_fkey"
            columns: ["warranty_claim_id"]
            isOneToOne: false
            referencedRelation: "warranty_claims"
            referencedColumns: ["id"]
          }
        ]
      }
      subcontractor_work_orders: {
        Row: {
          agreed_amount: number
          amount_outstanding: number
          amount_paid: number
          created_at: string
          end_date: string | null
          id: string
          notes: string | null
          pdf_storage_path: string | null
          project_id: string
          raised_by: string
          scope_of_work: string
          start_date: string | null
          status: string
          updated_at: string
          vendor_id: string
          work_order_number: string
        }
        Insert: {
          agreed_amount: number
          amount_outstanding?: number
          amount_paid?: number
          created_at?: string
          end_date?: string | null
          id?: string
          notes?: string | null
          pdf_storage_path?: string | null
          project_id: string
          raised_by: string
          scope_of_work: string
          start_date?: string | null
          status?: string
          updated_at?: string
          vendor_id: string
          work_order_number: string
        }
        Update: {
          agreed_amount?: number
          amount_outstanding?: number
          amount_paid?: number
          created_at?: string
          end_date?: string | null
          id?: string
          notes?: string | null
          pdf_storage_path?: string | null
          project_id?: string
          raised_by?: string
          scope_of_work?: string
          start_date?: string | null
          status?: string
          updated_at?: string
          vendor_id?: string
          work_order_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "subcontractor_work_orders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subcontractor_work_orders_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subcontractor_work_orders_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subcontractor_work_orders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      system_logs: {
        Row: {
          created_at: string
          duration_ms: number | null
          entity_id: string | null
          entity_type: string | null
          error_message: string | null
          event_type: string
          function_name: string
          id: string
          metadata: Json | null
          status: string
        }
        Insert: {
          created_at?: string
          duration_ms?: number | null
          entity_id?: string | null
          entity_type?: string | null
          error_message?: string | null
          event_type: string
          function_name: string
          id?: string
          metadata?: Json | null
          status: string
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          entity_id?: string | null
          entity_type?: string | null
          error_message?: string | null
          event_type?: string
          function_name?: string
          id?: string
          metadata?: Json | null
          status?: string
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          id: boolean
          proposal_gate_enabled: boolean
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          id?: boolean
          proposal_gate_enabled?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: boolean
          proposal_gate_enabled?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "system_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "system_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      system_webhook_failures: {
        Row: {
          attempt_count: number
          created_at: string
          error_message: string | null
          id: string
          last_attempted_at: string
          payload: Json
          resolved: boolean
          resolved_at: string | null
          updated_at: string
          webhook_url: string
        }
        Insert: {
          attempt_count?: number
          created_at?: string
          error_message?: string | null
          id?: string
          last_attempted_at?: string
          payload: Json
          resolved?: boolean
          resolved_at?: string | null
          updated_at?: string
          webhook_url: string
        }
        Update: {
          attempt_count?: number
          created_at?: string
          error_message?: string | null
          id?: string
          last_attempted_at?: string
          payload?: Json
          resolved?: boolean
          resolved_at?: string | null
          updated_at?: string
          webhook_url?: string
        }
        Relationships: []
      }
      table_views: {
        Row: {
          columns: Json
          created_at: string
          entity_type: string
          filters: Json
          id: string
          is_default: boolean
          name: string
          owner_id: string
          page_size: number
          position: number
          quick_filters: Json
          sort_column: string | null
          sort_direction: string | null
          updated_at: string
          visibility: string
        }
        Insert: {
          columns?: Json
          created_at?: string
          entity_type: string
          filters?: Json
          id?: string
          is_default?: boolean
          name: string
          owner_id: string
          page_size?: number
          position?: number
          quick_filters?: Json
          sort_column?: string | null
          sort_direction?: string | null
          updated_at?: string
          visibility?: string
        }
        Update: {
          columns?: Json
          created_at?: string
          entity_type?: string
          filters?: Json
          id?: string
          is_default?: boolean
          name?: string
          owner_id?: string
          page_size?: number
          position?: number
          quick_filters?: Json
          sort_column?: string | null
          sort_direction?: string | null
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "table_views_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      task_suggestion_queue: {
        Row: {
          ai_task_description: string | null
          ai_task_title: string | null
          ai_tokens_used: number | null
          created_at: string
          created_task_id: string | null
          entity_id: string
          entity_type: string
          id: string
          processed_at: string | null
          staleness_signal: string
          status: string
          suggested_assignee_employee_id: string | null
        }
        Insert: {
          ai_task_description?: string | null
          ai_task_title?: string | null
          ai_tokens_used?: number | null
          created_at?: string
          created_task_id?: string | null
          entity_id: string
          entity_type: string
          id?: string
          processed_at?: string | null
          staleness_signal: string
          status?: string
          suggested_assignee_employee_id?: string | null
        }
        Update: {
          ai_task_description?: string | null
          ai_task_title?: string | null
          ai_tokens_used?: number | null
          created_at?: string
          created_task_id?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          processed_at?: string | null
          staleness_signal?: string
          status?: string
          suggested_assignee_employee_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_suggestion_queue_created_task_id_fkey"
            columns: ["created_task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_suggestion_queue_suggested_assignee_employee_id_fkey"
            columns: ["suggested_assignee_employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_suggestion_queue_suggested_assignee_employee_id_fkey"
            columns: ["suggested_assignee_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      task_work_logs: {
        Row: {
          created_at: string | null
          description: string
          hours_spent: number | null
          id: string
          log_date: string
          logged_by: string
          progress_pct: number | null
          task_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description: string
          hours_spent?: number | null
          id?: string
          log_date?: string
          logged_by: string
          progress_pct?: number | null
          task_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string
          hours_spent?: number | null
          id?: string
          log_date?: string
          logged_by?: string
          progress_pct?: number | null
          task_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_work_logs_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_work_logs_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_work_logs_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          }
          ]
      }
      tasks: {
        Row: {
          assigned_date: string | null
          assigned_to: string
          category: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string
          deleted_at: string | null
          description: string | null
          due_date: string | null
          entity_id: string | null
          entity_type: string
          id: string
          is_completed: boolean
          milestone_id: string | null
          priority: string
          project_id: string | null
          remarks: string | null
          title: string
          updated_at: string
        }
        Insert: {
          assigned_date?: string | null
          assigned_to: string
          category?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by: string
          deleted_at?: string | null
          description?: string | null
          due_date?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          is_completed?: boolean
          milestone_id?: string | null
          priority?: string
          project_id?: string | null
          remarks?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          assigned_date?: string | null
          assigned_to?: string
          category?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string
          deleted_at?: string | null
          description?: string | null
          due_date?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          is_completed?: boolean
          milestone_id?: string | null
          priority?: string
          project_id?: string | null
          remarks?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "project_milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      three_way_match: {
        Row: {
          created_at: string
          dc_total_qty: number
          exception_notes: string | null
          exception_resolved: boolean
          grn_total_qty: number
          id: string
          match_status: string
          po_total_qty: number
          project_id: string
          purchase_order_id: string
          resolved_at: string | null
          resolved_by: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          dc_total_qty: number
          exception_notes?: string | null
          exception_resolved?: boolean
          grn_total_qty: number
          id?: string
          match_status: string
          po_total_qty: number
          project_id: string
          purchase_order_id: string
          resolved_at?: string | null
          resolved_by?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          dc_total_qty?: number
          exception_notes?: string | null
          exception_resolved?: boolean
          grn_total_qty?: number
          id?: string
          match_status?: string
          po_total_qty?: number
          project_id?: string
          purchase_order_id?: string
          resolved_at?: string | null
          resolved_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "three_way_match_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "three_way_match_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "three_way_match_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "three_way_match_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      training_assessment_results: {
        Row: {
          answers_raw: Json | null
          assessed_by: string | null
          assessment_date: string
          attempt_number: number
          certificate_issued: boolean
          certificate_storage_path: string | null
          created_at: string
          employee_id: string
          id: string
          module_id: string
          pass_threshold_pct: number
          passed: boolean
          score_pct: number
        }
        Insert: {
          answers_raw?: Json | null
          assessed_by?: string | null
          assessment_date?: string
          attempt_number?: number
          certificate_issued?: boolean
          certificate_storage_path?: string | null
          created_at?: string
          employee_id: string
          id?: string
          module_id: string
          pass_threshold_pct?: number
          passed: boolean
          score_pct: number
        }
        Update: {
          answers_raw?: Json | null
          assessed_by?: string | null
          assessment_date?: string
          attempt_number?: number
          certificate_issued?: boolean
          certificate_storage_path?: string | null
          created_at?: string
          employee_id?: string
          id?: string
          module_id?: string
          pass_threshold_pct?: number
          passed?: boolean
          score_pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "training_assessment_results_assessed_by_fkey"
            columns: ["assessed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_assessment_results_assessed_by_fkey"
            columns: ["assessed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_assessment_results_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_assessment_results_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_assessment_results_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "training_modules"
            referencedColumns: ["id"]
          }
        ]
      }
      training_modules: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          estimated_days: number | null
          id: string
          is_active: boolean
          is_onboarding_required: boolean
          module_name: string
          module_type: string
          target_roles: Database["public"]["Enums"]["app_role"][]
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          estimated_days?: number | null
          id?: string
          is_active?: boolean
          is_onboarding_required?: boolean
          module_name: string
          module_type: string
          target_roles?: Database["public"]["Enums"]["app_role"][]
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          estimated_days?: number | null
          id?: string
          is_active?: boolean
          is_onboarding_required?: boolean
          module_name?: string
          module_type?: string
          target_roles?: Database["public"]["Enums"]["app_role"][]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_modules_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_modules_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      training_questions: {
        Row: {
          accuracy_review_date: string | null
          correct_answer: string
          correct_rate_pct: number
          created_at: string
          created_by: string | null
          difficulty: string
          explanation: string | null
          id: string
          is_active: boolean
          is_suspended: boolean
          is_time_sensitive: boolean
          last_verified_at: string | null
          last_verified_by: string | null
          module_id: string
          option_a: string | null
          option_b: string | null
          option_c: string | null
          option_d: string | null
          question_text: string
          question_type: string
          suspended_reason: string | null
          times_correct: number
          times_delivered: number
          updated_at: string
        }
        Insert: {
          accuracy_review_date?: string | null
          correct_answer: string
          correct_rate_pct?: number
          created_at?: string
          created_by?: string | null
          difficulty?: string
          explanation?: string | null
          id?: string
          is_active?: boolean
          is_suspended?: boolean
          is_time_sensitive?: boolean
          last_verified_at?: string | null
          last_verified_by?: string | null
          module_id: string
          option_a?: string | null
          option_b?: string | null
          option_c?: string | null
          option_d?: string | null
          question_text: string
          question_type: string
          suspended_reason?: string | null
          times_correct?: number
          times_delivered?: number
          updated_at?: string
        }
        Update: {
          accuracy_review_date?: string | null
          correct_answer?: string
          correct_rate_pct?: number
          created_at?: string
          created_by?: string | null
          difficulty?: string
          explanation?: string | null
          id?: string
          is_active?: boolean
          is_suspended?: boolean
          is_time_sensitive?: boolean
          last_verified_at?: string | null
          last_verified_by?: string | null
          module_id?: string
          option_a?: string | null
          option_b?: string | null
          option_c?: string | null
          option_d?: string | null
          question_text?: string
          question_type?: string
          suspended_reason?: string | null
          times_correct?: number
          times_delivered?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_questions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_questions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_questions_last_verified_by_fkey"
            columns: ["last_verified_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_questions_last_verified_by_fkey"
            columns: ["last_verified_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_questions_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "training_modules"
            referencedColumns: ["id"]
          }
        ]
      }
      vendor_bill_items: {
        Row: {
          cgst_amount: number
          cgst_rate_pct: number
          created_at: string
          description: string | null
          discount_amount: number
          hsn_code: string | null
          id: string
          igst_amount: number
          igst_rate_pct: number
          item_name: string
          purchase_order_item_id: string | null
          quantity: number
          rate: number
          sgst_amount: number
          sgst_rate_pct: number
          taxable_amount: number
          total_amount: number
          vendor_bill_id: string
          zoho_account_code: string | null
          zoho_item_id: string | null
        }
        Insert: {
          cgst_amount?: number
          cgst_rate_pct?: number
          created_at?: string
          description?: string | null
          discount_amount?: number
          hsn_code?: string | null
          id?: string
          igst_amount?: number
          igst_rate_pct?: number
          item_name: string
          purchase_order_item_id?: string | null
          quantity?: number
          rate?: number
          sgst_amount?: number
          sgst_rate_pct?: number
          taxable_amount?: number
          total_amount?: number
          vendor_bill_id: string
          zoho_account_code?: string | null
          zoho_item_id?: string | null
        }
        Update: {
          cgst_amount?: number
          cgst_rate_pct?: number
          created_at?: string
          description?: string | null
          discount_amount?: number
          hsn_code?: string | null
          id?: string
          igst_amount?: number
          igst_rate_pct?: number
          item_name?: string
          purchase_order_item_id?: string | null
          quantity?: number
          rate?: number
          sgst_amount?: number
          sgst_rate_pct?: number
          taxable_amount?: number
          total_amount?: number
          vendor_bill_id?: string
          zoho_account_code?: string | null
          zoho_item_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_bill_items_purchase_order_item_id_fkey"
            columns: ["purchase_order_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_bill_items_vendor_bill_id_fkey"
            columns: ["vendor_bill_id"]
            isOneToOne: false
            referencedRelation: "vendor_bills"
            referencedColumns: ["id"]
          }
        ]
      }
      vendor_bills: {
        Row: {
          ai_confidence_score: number | null
          ai_extracted_at: string | null
          ai_extracted_data: Json | null
          ai_model: string | null
          ai_source_attachment_path: string | null
          ai_source_email_id: string | null
          ai_status: string | null
          amount_paid: number
          balance_due: number | null
          bill_date: string
          bill_number: string
          cess_amount: number
          cgst_amount: number
          created_at: string
          created_by: string | null
          due_date: string | null
          id: string
          igst_amount: number
          notes: string | null
          project_id: string | null
          purchase_order_id: string | null
          round_off: number
          sgst_amount: number
          source: string
          status: Database["public"]["Enums"]["vendor_bill_status"]
          subtotal: number
          tds_amount: number
          terms_and_conditions: string | null
          total_amount: number
          updated_at: string
          vendor_id: string
          zoho_bill_id: string | null
          zoho_vendor_gst_treatment: string | null
        }
        Insert: {
          ai_confidence_score?: number | null
          ai_extracted_at?: string | null
          ai_extracted_data?: Json | null
          ai_model?: string | null
          ai_source_attachment_path?: string | null
          ai_source_email_id?: string | null
          ai_status?: string | null
          amount_paid?: number
          balance_due?: number | null
          bill_date: string
          bill_number: string
          cess_amount?: number
          cgst_amount?: number
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          igst_amount?: number
          notes?: string | null
          project_id?: string | null
          purchase_order_id?: string | null
          round_off?: number
          sgst_amount?: number
          source?: string
          status?: Database["public"]["Enums"]["vendor_bill_status"]
          subtotal?: number
          tds_amount?: number
          terms_and_conditions?: string | null
          total_amount?: number
          updated_at?: string
          vendor_id: string
          zoho_bill_id?: string | null
          zoho_vendor_gst_treatment?: string | null
        }
        Update: {
          ai_confidence_score?: number | null
          ai_extracted_at?: string | null
          ai_extracted_data?: Json | null
          ai_model?: string | null
          ai_source_attachment_path?: string | null
          ai_source_email_id?: string | null
          ai_status?: string | null
          amount_paid?: number
          balance_due?: number | null
          bill_date?: string
          bill_number?: string
          cess_amount?: number
          cgst_amount?: number
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          igst_amount?: number
          notes?: string | null
          project_id?: string | null
          purchase_order_id?: string | null
          round_off?: number
          sgst_amount?: number
          source?: string
          status?: Database["public"]["Enums"]["vendor_bill_status"]
          subtotal?: number
          tds_amount?: number
          terms_and_conditions?: string | null
          total_amount?: number
          updated_at?: string
          vendor_id?: string
          zoho_bill_id?: string | null
          zoho_vendor_gst_treatment?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_bills_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_bills_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_bills_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_bills_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_bills_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      vendor_delivery_challan_items: {
        Row: {
          condition_on_arrival: string | null
          created_at: string
          damage_notes: string | null
          id: string
          item_description: string
          po_item_id: string | null
          quantity_delivered: number
          serial_numbers: string[] | null
          unit: string
          unit_price: number | null
          vendor_dc_id: string
        }
        Insert: {
          condition_on_arrival?: string | null
          created_at?: string
          damage_notes?: string | null
          id?: string
          item_description: string
          po_item_id?: string | null
          quantity_delivered: number
          serial_numbers?: string[] | null
          unit: string
          unit_price?: number | null
          vendor_dc_id: string
        }
        Update: {
          condition_on_arrival?: string | null
          created_at?: string
          damage_notes?: string | null
          id?: string
          item_description?: string
          po_item_id?: string | null
          quantity_delivered?: number
          serial_numbers?: string[] | null
          unit?: string
          unit_price?: number | null
          vendor_dc_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_delivery_challan_items_po_item_id_fkey"
            columns: ["po_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_delivery_challan_items_vendor_dc_id_fkey"
            columns: ["vendor_dc_id"]
            isOneToOne: false
            referencedRelation: "vendor_delivery_challans"
            referencedColumns: ["id"]
          }
        ]
      }
      vendor_delivery_challans: {
        Row: {
          created_at: string
          driver_name: string | null
          id: string
          pdf_storage_path: string | null
          project_id: string
          purchase_order_id: string
          received_by: string
          received_date: string
          rejection_notes: string | null
          signed_at: string | null
          signed_by_name: string | null
          signed_dc_storage_path: string | null
          status: string
          updated_at: string
          vehicle_number: string | null
          vendor_dc_date: string
          vendor_dc_number: string
          vendor_id: string
        }
        Insert: {
          created_at?: string
          driver_name?: string | null
          id?: string
          pdf_storage_path?: string | null
          project_id: string
          purchase_order_id: string
          received_by: string
          received_date?: string
          rejection_notes?: string | null
          signed_at?: string | null
          signed_by_name?: string | null
          signed_dc_storage_path?: string | null
          status?: string
          updated_at?: string
          vehicle_number?: string | null
          vendor_dc_date: string
          vendor_dc_number: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          driver_name?: string | null
          id?: string
          pdf_storage_path?: string | null
          project_id?: string
          purchase_order_id?: string
          received_by?: string
          received_date?: string
          rejection_notes?: string | null
          signed_at?: string | null
          signed_by_name?: string | null
          signed_dc_storage_path?: string | null
          status?: string
          updated_at?: string
          vehicle_number?: string | null
          vendor_dc_date?: string
          vendor_dc_number?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_delivery_challans_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_delivery_challans_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_delivery_challans_received_by_fkey"
            columns: ["received_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_delivery_challans_received_by_fkey"
            columns: ["received_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_delivery_challans_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      vendor_payments: {
        Row: {
          amount: number
          bank_name: string | null
          bill_clearing_package_id: string | null
          cheque_date: string | null
          created_at: string
          days_from_bill: number | null
          days_from_po: number | null
          id: string
          msme_compliant: boolean
          notes: string | null
          payment_date: string
          payment_method: string
          payment_reference: string | null
          po_date: string | null
          project_id: string | null
          purchase_order_id: string | null
          recorded_by: string
          source: string
          vendor_bill_id: string | null
          vendor_id: string
          zoho_vendor_payment_id: string | null
        }
        Insert: {
          amount: number
          bank_name?: string | null
          bill_clearing_package_id?: string | null
          cheque_date?: string | null
          created_at?: string
          days_from_bill?: number | null
          days_from_po?: number | null
          id?: string
          msme_compliant?: boolean
          notes?: string | null
          payment_date: string
          payment_method: string
          payment_reference?: string | null
          po_date?: string | null
          project_id?: string | null
          purchase_order_id?: string | null
          recorded_by: string
          source?: string
          vendor_bill_id?: string | null
          vendor_id: string
          zoho_vendor_payment_id?: string | null
        }
        Update: {
          amount?: number
          bank_name?: string | null
          bill_clearing_package_id?: string | null
          cheque_date?: string | null
          created_at?: string
          days_from_bill?: number | null
          days_from_po?: number | null
          id?: string
          msme_compliant?: boolean
          notes?: string | null
          payment_date?: string
          payment_method?: string
          payment_reference?: string | null
          po_date?: string | null
          project_id?: string | null
          purchase_order_id?: string | null
          recorded_by?: string
          source?: string
          vendor_bill_id?: string | null
          vendor_id?: string
          zoho_vendor_payment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_payments_bill_clearing_package_id_fkey"
            columns: ["bill_clearing_package_id"]
            isOneToOne: false
            referencedRelation: "bill_clearing_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_payments_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_payments_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_payments_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_payments_vendor_bill_id_fkey"
            columns: ["vendor_bill_id"]
            isOneToOne: false
            referencedRelation: "vendor_bills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_payments_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          }
        ]
      }
      vendors: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          bank_account_name: string | null
          bank_account_number: string | null
          bank_ifsc: string | null
          bank_name: string | null
          blacklist_reason: string | null
          city: string | null
          company_name: string
          contact_person: string | null
          created_at: string
          deleted_at: string | null
          email: string | null
          gstin: string | null
          id: string
          is_active: boolean
          is_blacklisted: boolean
          is_msme: boolean
          is_preferred: boolean
          notes: string | null
          pan_number: string | null
          payment_terms_days: number
          phone: string | null
          pincode: string | null
          state: string | null
          udyam_number: string | null
          udyam_type: string | null
          updated_at: string
          vendor_code: string
          vendor_type: string
          zoho_vendor_id: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          bank_name?: string | null
          blacklist_reason?: string | null
          city?: string | null
          company_name: string
          contact_person?: string | null
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          gstin?: string | null
          id?: string
          is_active?: boolean
          is_blacklisted?: boolean
          is_msme?: boolean
          is_preferred?: boolean
          notes?: string | null
          pan_number?: string | null
          payment_terms_days?: number
          phone?: string | null
          pincode?: string | null
          state?: string | null
          udyam_number?: string | null
          udyam_type?: string | null
          updated_at?: string
          vendor_code: string
          vendor_type: string
          zoho_vendor_id?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          bank_name?: string | null
          blacklist_reason?: string | null
          city?: string | null
          company_name?: string
          contact_person?: string | null
          created_at?: string
          deleted_at?: string | null
          email?: string | null
          gstin?: string | null
          id?: string
          is_active?: boolean
          is_blacklisted?: boolean
          is_msme?: boolean
          is_preferred?: boolean
          notes?: string | null
          pan_number?: string | null
          payment_terms_days?: number
          phone?: string | null
          pincode?: string | null
          state?: string | null
          udyam_number?: string | null
          udyam_type?: string | null
          updated_at?: string
          vendor_code?: string
          vendor_type?: string
          zoho_vendor_id?: string | null
        }
        Relationships: []
      }
      vip_contact_interactions: {
        Row: {
          created_at: string
          follow_up_date: string | null
          id: string
          interaction_date: string
          interaction_type: string
          logged_by: string
          outcome: string | null
          summary: string
          vip_contact_id: string
        }
        Insert: {
          created_at?: string
          follow_up_date?: string | null
          id?: string
          interaction_date?: string
          interaction_type: string
          logged_by: string
          outcome?: string | null
          summary: string
          vip_contact_id: string
        }
        Update: {
          created_at?: string
          follow_up_date?: string | null
          id?: string
          interaction_date?: string
          interaction_type?: string
          logged_by?: string
          outcome?: string | null
          summary?: string
          vip_contact_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vip_contact_interactions_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vip_contact_interactions_logged_by_fkey"
            columns: ["logged_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vip_contact_interactions_vip_contact_id_fkey"
            columns: ["vip_contact_id"]
            isOneToOne: false
            referencedRelation: "vip_contacts"
            referencedColumns: ["id"]
          }
        ]
      }
      vip_contacts: {
        Row: {
          area: string | null
          city: string | null
          company: string | null
          contact_type: string
          created_at: string
          deleted_at: string | null
          designation: string | null
          email: string | null
          estimated_annual_referrals: number | null
          full_name: string
          id: string
          is_active: boolean
          last_contacted_at: string | null
          next_touchpoint_date: string | null
          notes: string | null
          phone: string
          preferred_contact_method: string | null
          projects_referred_count: number
          relationship_owner: string
          total_referred_value: number
          updated_at: string
          whatsapp: string | null
        }
        Insert: {
          area?: string | null
          city?: string | null
          company?: string | null
          contact_type: string
          created_at?: string
          deleted_at?: string | null
          designation?: string | null
          email?: string | null
          estimated_annual_referrals?: number | null
          full_name: string
          id?: string
          is_active?: boolean
          last_contacted_at?: string | null
          next_touchpoint_date?: string | null
          notes?: string | null
          phone: string
          preferred_contact_method?: string | null
          projects_referred_count?: number
          relationship_owner: string
          total_referred_value?: number
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          area?: string | null
          city?: string | null
          company?: string | null
          contact_type?: string
          created_at?: string
          deleted_at?: string | null
          designation?: string | null
          email?: string | null
          estimated_annual_referrals?: number | null
          full_name?: string
          id?: string
          is_active?: boolean
          last_contacted_at?: string | null
          next_touchpoint_date?: string | null
          notes?: string | null
          phone?: string
          preferred_contact_method?: string | null
          projects_referred_count?: number
          relationship_owner?: string
          total_referred_value?: number
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vip_contacts_relationship_owner_fkey"
            columns: ["relationship_owner"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vip_contacts_relationship_owner_fkey"
            columns: ["relationship_owner"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      voice_report_log: {
        Row: {
          applied_at: string | null
          asr_cost_inr: number | null
          asr_provider: string
          audio_storage_path: string | null
          created_at: string
          daily_site_report_id: string | null
          detected_actions: Json
          detected_project_id: string | null
          error_message: string | null
          expires_at: string
          id: string
          llm_tokens_in: number | null
          llm_tokens_out: number | null
          project_match_confidence: number | null
          raw_transcript: string | null
          sender_employee_id: string | null
          sender_phone: string
          status: string
          structured_json: Json | null
        }
        Insert: {
          applied_at?: string | null
          asr_cost_inr?: number | null
          asr_provider?: string
          audio_storage_path?: string | null
          created_at?: string
          daily_site_report_id?: string | null
          detected_actions?: Json
          detected_project_id?: string | null
          error_message?: string | null
          expires_at?: string
          id?: string
          llm_tokens_in?: number | null
          llm_tokens_out?: number | null
          project_match_confidence?: number | null
          raw_transcript?: string | null
          sender_employee_id?: string | null
          sender_phone: string
          status?: string
          structured_json?: Json | null
        }
        Update: {
          applied_at?: string | null
          asr_cost_inr?: number | null
          asr_provider?: string
          audio_storage_path?: string | null
          created_at?: string
          daily_site_report_id?: string | null
          detected_actions?: Json
          detected_project_id?: string | null
          error_message?: string | null
          expires_at?: string
          id?: string
          llm_tokens_in?: number | null
          llm_tokens_out?: number | null
          project_match_confidence?: number | null
          raw_transcript?: string | null
          sender_employee_id?: string | null
          sender_phone?: string
          status?: string
          structured_json?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "voice_report_log_daily_site_report_id_fkey"
            columns: ["daily_site_report_id"]
            isOneToOne: false
            referencedRelation: "daily_site_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_report_log_detected_project_id_fkey"
            columns: ["detected_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_report_log_sender_employee_id_fkey"
            columns: ["sender_employee_id"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_report_log_sender_employee_id_fkey"
            columns: ["sender_employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      warranty_claims: {
        Row: {
          claim_document_path: string | null
          claim_number: string
          claim_type: string
          claimed_on: string
          created_at: string
          description: string
          id: string
          manufacturer_claim_ref: string | null
          manufacturer_responded_at: string | null
          manufacturer_response: string | null
          om_ticket_id: string | null
          project_id: string
          raised_by: string
          replacement_provided: boolean
          replacement_stock_piece_id: string | null
          resolution_notes: string | null
          resolved_at: string | null
          submitted_at: string | null
          submitted_to_manufacturer: boolean
          updated_at: string
          warranty_registration_id: string
        }
        Insert: {
          claim_document_path?: string | null
          claim_number: string
          claim_type: string
          claimed_on?: string
          created_at?: string
          description: string
          id?: string
          manufacturer_claim_ref?: string | null
          manufacturer_responded_at?: string | null
          manufacturer_response?: string | null
          om_ticket_id?: string | null
          project_id: string
          raised_by: string
          replacement_provided?: boolean
          replacement_stock_piece_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          submitted_at?: string | null
          submitted_to_manufacturer?: boolean
          updated_at?: string
          warranty_registration_id: string
        }
        Update: {
          claim_document_path?: string | null
          claim_number?: string
          claim_type?: string
          claimed_on?: string
          created_at?: string
          description?: string
          id?: string
          manufacturer_claim_ref?: string | null
          manufacturer_responded_at?: string | null
          manufacturer_response?: string | null
          om_ticket_id?: string | null
          project_id?: string
          raised_by?: string
          replacement_provided?: boolean
          replacement_stock_piece_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          submitted_at?: string | null
          submitted_to_manufacturer?: boolean
          updated_at?: string
          warranty_registration_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "warranty_claims_om_ticket_id_fkey"
            columns: ["om_ticket_id"]
            isOneToOne: false
            referencedRelation: "om_service_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_claims_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_claims_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_claims_raised_by_fkey"
            columns: ["raised_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_claims_replacement_stock_piece_id_fkey"
            columns: ["replacement_stock_piece_id"]
            isOneToOne: false
            referencedRelation: "stock_pieces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_claims_warranty_registration_id_fkey"
            columns: ["warranty_registration_id"]
            isOneToOne: false
            referencedRelation: "warranty_registrations"
            referencedColumns: ["id"]
          }
        ]
      }
      warranty_registrations: {
        Row: {
          brand: string
          commissioning_report_id: string | null
          created_at: string
          id: string
          is_active: boolean
          is_expired: boolean
          item_category: string
          model: string
          project_id: string
          purchase_invoice_number: string | null
          purchase_invoice_path: string | null
          serial_number: string
          signed_dc_path: string | null
          stock_piece_id: string
          updated_at: string
          warrantor: string
          warranty_card_path: string | null
          warranty_end_date: string
          warranty_start_date: string
          warranty_type: string
          warranty_years: number
        }
        Insert: {
          brand: string
          commissioning_report_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_expired?: boolean
          item_category: string
          model: string
          project_id: string
          purchase_invoice_number?: string | null
          purchase_invoice_path?: string | null
          serial_number: string
          signed_dc_path?: string | null
          stock_piece_id: string
          updated_at?: string
          warrantor: string
          warranty_card_path?: string | null
          warranty_end_date: string
          warranty_start_date: string
          warranty_type: string
          warranty_years: number
        }
        Update: {
          brand?: string
          commissioning_report_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_expired?: boolean
          item_category?: string
          model?: string
          project_id?: string
          purchase_invoice_number?: string | null
          purchase_invoice_path?: string | null
          serial_number?: string
          signed_dc_path?: string | null
          stock_piece_id?: string
          updated_at?: string
          warrantor?: string
          warranty_card_path?: string | null
          warranty_end_date?: string
          warranty_start_date?: string
          warranty_type?: string
          warranty_years?: number
        }
        Relationships: [
          {
            foreignKeyName: "warranty_registrations_commissioning_report_id_fkey"
            columns: ["commissioning_report_id"]
            isOneToOne: false
            referencedRelation: "commissioning_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_registrations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_registrations_stock_piece_id_fkey"
            columns: ["stock_piece_id"]
            isOneToOne: true
            referencedRelation: "stock_pieces"
            referencedColumns: ["id"]
          }
        ]
      }
      whatsapp_import_queue: {
        Row: {
          chat_profile: string
          confidence_score: number | null
          created_at: string
          extracted_data: Json
          extraction_type: string
          id: string
          inserted_id: string | null
          inserted_table: string | null
          matched_lead_id: string | null
          matched_project_id: string | null
          matched_project_name: string | null
          media_filenames: string[] | null
          message_hash: string
          message_timestamp: string
          raw_message_text: string | null
          requires_finance_review: boolean
          review_notes: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          sender_name: string
        }
        Insert: {
          chat_profile: string
          confidence_score?: number | null
          created_at?: string
          extracted_data?: Json
          extraction_type: string
          id?: string
          inserted_id?: string | null
          inserted_table?: string | null
          matched_lead_id?: string | null
          matched_project_id?: string | null
          matched_project_name?: string | null
          media_filenames?: string[] | null
          message_hash: string
          message_timestamp: string
          raw_message_text?: string | null
          requires_finance_review?: boolean
          review_notes?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          sender_name: string
        }
        Update: {
          chat_profile?: string
          confidence_score?: number | null
          created_at?: string
          extracted_data?: Json
          extraction_type?: string
          id?: string
          inserted_id?: string | null
          inserted_table?: string | null
          matched_lead_id?: string | null
          matched_project_id?: string | null
          matched_project_name?: string | null
          media_filenames?: string[] | null
          message_hash?: string
          message_timestamp?: string
          raw_message_text?: string | null
          requires_finance_review?: boolean
          review_notes?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          sender_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_import_queue_matched_lead_id_fkey"
            columns: ["matched_lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_import_queue_matched_project_id_fkey"
            columns: ["matched_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_import_queue_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_import_queue_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      zoho_account_codes: {
        Row: {
          account_code: string | null
          account_id: string
          account_name: string
          account_type: string
          erp_expense_category: string | null
          imported_at: string
          is_active: boolean
          parent_account: string | null
        }
        Insert: {
          account_code?: string | null
          account_id: string
          account_name: string
          account_type: string
          erp_expense_category?: string | null
          imported_at?: string
          is_active?: boolean
          parent_account?: string | null
        }
        Update: {
          account_code?: string | null
          account_id?: string
          account_name?: string
          account_type?: string
          erp_expense_category?: string | null
          imported_at?: string
          is_active?: boolean
          parent_account?: string | null
        }
        Relationships: []
      }
      zoho_attribution_audit: {
        Row: {
          decision: string
          entity_id: string
          entity_type: string
          from_project_id: string | null
          id: string
          made_at: string
          made_by: string
          notes: string | null
          to_project_id: string | null
        }
        Insert: {
          decision: string
          entity_id: string
          entity_type: string
          from_project_id?: string | null
          id?: string
          made_at?: string
          made_by: string
          notes?: string | null
          to_project_id?: string | null
        }
        Update: {
          decision?: string
          entity_id?: string
          entity_type?: string
          from_project_id?: string | null
          id?: string
          made_at?: string
          made_by?: string
          notes?: string | null
          to_project_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "zoho_attribution_audit_from_project_id_fkey"
            columns: ["from_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zoho_attribution_audit_made_by_fkey"
            columns: ["made_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zoho_attribution_audit_made_by_fkey"
            columns: ["made_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zoho_attribution_audit_to_project_id_fkey"
            columns: ["to_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      zoho_invoice_line_items: {
        Row: {
          amount: number | null
          created_at: string
          id: string
          invoice_id: string
          item_description: string | null
          item_name: string | null
          line_number: number
          quantity: number | null
          rate: number | null
          zoho_invoice_id: string
        }
        Insert: {
          amount?: number | null
          created_at?: string
          id?: string
          invoice_id: string
          item_description?: string | null
          item_name?: string | null
          line_number: number
          quantity?: number | null
          rate?: number | null
          zoho_invoice_id: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          id?: string
          invoice_id?: string
          item_description?: string | null
          item_name?: string | null
          line_number?: number
          quantity?: number | null
          rate?: number | null
          zoho_invoice_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "zoho_invoice_line_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          }
          ]
      }
      zoho_items: {
        Row: {
          hsn_code: string | null
          imported_at: string
          inter_state_tax_id: string | null
          intra_state_tax_id: string | null
          is_active: boolean
          item_name: string
          purchase_account: string | null
          purchase_rate: number | null
          rate: number | null
          sales_account: string | null
          sku: string | null
          zoho_item_id: string
        }
        Insert: {
          hsn_code?: string | null
          imported_at?: string
          inter_state_tax_id?: string | null
          intra_state_tax_id?: string | null
          is_active?: boolean
          item_name: string
          purchase_account?: string | null
          purchase_rate?: number | null
          rate?: number | null
          sales_account?: string | null
          sku?: string | null
          zoho_item_id: string
        }
        Update: {
          hsn_code?: string | null
          imported_at?: string
          inter_state_tax_id?: string | null
          intra_state_tax_id?: string | null
          is_active?: boolean
          item_name?: string
          purchase_account?: string | null
          purchase_rate?: number | null
          rate?: number | null
          sales_account?: string | null
          sku?: string | null
          zoho_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "zoho_items_inter_state_tax_id_fkey"
            columns: ["inter_state_tax_id"]
            isOneToOne: false
            referencedRelation: "zoho_tax_codes"
            referencedColumns: ["tax_id"]
          },
          {
            foreignKeyName: "zoho_items_intra_state_tax_id_fkey"
            columns: ["intra_state_tax_id"]
            isOneToOne: false
            referencedRelation: "zoho_tax_codes"
            referencedColumns: ["tax_id"]
          }
        ]
      }
      zoho_monthly_summary: {
        Row: {
          account_id: string
          credit_total: number
          debit_total: number
          fetched_at: string
          id: string
          month: number
          transaction_count: number
          year: number
        }
        Insert: {
          account_id: string
          credit_total?: number
          debit_total?: number
          fetched_at?: string
          id?: string
          month: number
          transaction_count?: number
          year: number
        }
        Update: {
          account_id?: string
          credit_total?: number
          debit_total?: number
          fetched_at?: string
          id?: string
          month?: number
          transaction_count?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "zoho_monthly_summary_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "zoho_account_codes"
            referencedColumns: ["account_id"]
          }
        ]
      }
      zoho_project_mapping: {
        Row: {
          erp_project_id: string
          match_confidence: number
          match_method: string
          matched_at: string
          matched_by: string | null
          notes: string | null
          zoho_customer_name: string | null
          zoho_project_code: string | null
          zoho_project_id: string
          zoho_project_name: string
        }
        Insert: {
          erp_project_id: string
          match_confidence: number
          match_method: string
          matched_at?: string
          matched_by?: string | null
          notes?: string | null
          zoho_customer_name?: string | null
          zoho_project_code?: string | null
          zoho_project_id: string
          zoho_project_name: string
        }
        Update: {
          erp_project_id?: string
          match_confidence?: number
          match_method?: string
          matched_at?: string
          matched_by?: string | null
          notes?: string | null
          zoho_customer_name?: string | null
          zoho_project_code?: string | null
          zoho_project_id?: string
          zoho_project_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "zoho_project_mapping_erp_project_id_fkey"
            columns: ["erp_project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zoho_project_mapping_matched_by_fkey"
            columns: ["matched_by"]
            isOneToOne: false
            referencedRelation: "employee_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zoho_project_mapping_matched_by_fkey"
            columns: ["matched_by"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          }
          ]
      }
      zoho_sync_queue: {
        Row: {
          action: Database["public"]["Enums"]["zoho_sync_action"]
          attempt_count: number
          claimed_at: string | null
          created_at: string
          entity_id: string
          entity_type: Database["public"]["Enums"]["zoho_sync_entity_type"]
          id: string
          last_attempt_at: string | null
          last_error: string | null
          processed_at: string | null
          retry_count: number
          status: Database["public"]["Enums"]["zoho_sync_status"]
          synced_at: string | null
          zoho_response: Json | null
        }
        Insert: {
          action: Database["public"]["Enums"]["zoho_sync_action"]
          attempt_count?: number
          claimed_at?: string | null
          created_at?: string
          entity_id: string
          entity_type: Database["public"]["Enums"]["zoho_sync_entity_type"]
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          processed_at?: string | null
          retry_count?: number
          status?: Database["public"]["Enums"]["zoho_sync_status"]
          synced_at?: string | null
          zoho_response?: Json | null
        }
        Update: {
          action?: Database["public"]["Enums"]["zoho_sync_action"]
          attempt_count?: number
          claimed_at?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: Database["public"]["Enums"]["zoho_sync_entity_type"]
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          processed_at?: string | null
          retry_count?: number
          status?: Database["public"]["Enums"]["zoho_sync_status"]
          synced_at?: string | null
          zoho_response?: Json | null
        }
        Relationships: []
      }
      zoho_sync_runs: {
        Row: {
          entity: string | null
          error: string | null
          finished_at: string | null
          id: string
          mode: string
          rows_fetched: number
          rows_upserted: number
          started_at: string
          status: string | null
        }
        Insert: {
          entity?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          mode: string
          rows_fetched?: number
          rows_upserted?: number
          started_at?: string
          status?: string | null
        }
        Update: {
          entity?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          mode?: string
          rows_fetched?: number
          rows_upserted?: number
          started_at?: string
          status?: string | null
        }
        Relationships: []
      }
      zoho_sync_state: {
        Row: {
          entity: string
          last_error: string | null
          last_run_at: string | null
          last_run_status: string | null
          page_cursor: number
          total_rows_synced: number
          updated_at: string
          watermark: string | null
        }
        Insert: {
          entity: string
          last_error?: string | null
          last_run_at?: string | null
          last_run_status?: string | null
          page_cursor?: number
          total_rows_synced?: number
          updated_at?: string
          watermark?: string | null
        }
        Update: {
          entity?: string
          last_error?: string | null
          last_run_at?: string | null
          last_run_status?: string | null
          page_cursor?: number
          total_rows_synced?: number
          updated_at?: string
          watermark?: string | null
        }
        Relationships: []
      }
      zoho_tax_codes: {
        Row: {
          imported_at: string
          is_active: boolean
          tax_id: string
          tax_name: string
          tax_percentage: number
          tax_type: string
        }
        Insert: {
          imported_at?: string
          is_active?: boolean
          tax_id: string
          tax_name: string
          tax_percentage: number
          tax_type: string
        }
        Update: {
          imported_at?: string
          is_active?: boolean
          tax_id?: string
          tax_name?: string
          tax_percentage?: number
          tax_type?: string
        }
        Relationships: []
      }
    }
    Views: {
      channel_partners_safe: {
        Row: {
          agreement_end_date: string | null
          agreement_start_date: string | null
          agreement_storage_path: string | null
          annual_commission_ytd: number | null
          commission_rate: number | null
          commission_type: string | null
          contact_person: string | null
          created_at: string | null
          default_commission_pct: number | null
          deleted_at: string | null
          email: string | null
          id: string | null
          is_active: boolean | null
          is_internal: boolean | null
          leads_converted_count: number | null
          leads_referred_count: number | null
          lifetime_commission: number | null
          lifetime_referrals: number | null
          pan_number: string | null
          partner_name: string | null
          partner_type: string | null
          phone: string | null
          portal_token: string | null
          tds_applicable: boolean | null
          total_commission_paid: number | null
          updated_at: string | null
          whatsapp: string | null
        }
        Insert: {
          agreement_end_date?: string | null
          agreement_start_date?: string | null
          agreement_storage_path?: string | null
          annual_commission_ytd?: number | null
          commission_rate?: number | null
          commission_type?: string | null
          contact_person?: string | null
          created_at?: string | null
          default_commission_pct?: number | null
          deleted_at?: string | null
          email?: string | null
          id?: string | null
          is_active?: boolean | null
          is_internal?: boolean | null
          leads_converted_count?: number | null
          leads_referred_count?: number | null
          lifetime_commission?: number | null
          lifetime_referrals?: number | null
          pan_number?: string | null
          partner_name?: string | null
          partner_type?: string | null
          phone?: string | null
          portal_token?: string | null
          tds_applicable?: boolean | null
          total_commission_paid?: number | null
          updated_at?: string | null
          whatsapp?: string | null
        }
        Update: {
          agreement_end_date?: string | null
          agreement_start_date?: string | null
          agreement_storage_path?: string | null
          annual_commission_ytd?: number | null
          commission_rate?: number | null
          commission_type?: string | null
          contact_person?: string | null
          created_at?: string | null
          default_commission_pct?: number | null
          deleted_at?: string | null
          email?: string | null
          id?: string | null
          is_active?: boolean | null
          is_internal?: boolean | null
          leads_converted_count?: number | null
          leads_referred_count?: number | null
          lifetime_commission?: number | null
          lifetime_referrals?: number | null
          pan_number?: string | null
          partner_name?: string | null
          partner_type?: string | null
          phone?: string | null
          portal_token?: string | null
          tds_applicable?: boolean | null
          total_commission_paid?: number | null
          updated_at?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      employee_directory: {
        Row: {
          full_name: string | null
          id: string | null
          is_active: boolean | null
        }
        Insert: {
          full_name?: string | null
          id?: string | null
          is_active?: boolean | null
        }
        Update: {
          full_name?: string | null
          id?: string | null
          is_active?: boolean | null
        }
        Relationships: []
      }
      gsheet_erp_id_targets: {
        Row: {
          project_name: string | null
          project_number: string | null
          sheet_row: number | null
          source_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gsheet_rows_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sources"
            referencedColumns: ["id"]
          }
        ]
      }
      gsheet_unlinked_projects: {
        Row: {
          location: string | null
          project_key: string | null
          project_name: string | null
          sheet_row: number | null
          size: string | null
          source_id: string | null
          status: string | null
          years: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gsheet_rows_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "gsheet_sources"
            referencedColumns: ["id"]
          }
        ]
      }
      v_digest_employees_birthday_today: {
        Row: {
          age_today: number | null
          date_of_birth: string | null
          department: string | null
          designation: string | null
          employee_code: string | null
          employee_id: string | null
          full_name: string | null
          personal_email: string | null
          personal_phone: string | null
        }
        Insert: {
          age_today?: never
          date_of_birth?: string | null
          department?: string | null
          designation?: string | null
          employee_code?: string | null
          employee_id?: string | null
          full_name?: string | null
          personal_email?: string | null
          personal_phone?: string | null
        }
        Update: {
          age_today?: never
          date_of_birth?: string | null
          department?: string | null
          designation?: string | null
          employee_code?: string | null
          employee_id?: string | null
          full_name?: string | null
          personal_email?: string | null
          personal_phone?: string | null
        }
        Relationships: []
      }
      v_digest_expenses_pending_approval: {
        Row: {
          amount: number | null
          category: string | null
          days_pending: number | null
          description: string | null
          expense_date: string | null
          expense_id: string | null
          manager_id: string | null
          manager_name: string | null
          manager_phone: string | null
          project_number: string | null
          submitted_at: string | null
          submitter_id: string | null
          submitter_name: string | null
          submitter_phone: string | null
          voucher_number: string | null
        }
        Relationships: []
      }
      v_digest_followup_tasks_today: {
        Row: {
          assignee_name: string | null
          category: string | null
          customer_name: string | null
          due_date: string | null
          entity_id: string | null
          entity_type: string | null
          id: string | null
          title: string | null
        }
        Relationships: []
      }
      v_digest_invoices_due_7d: {
        Row: {
          amount_outstanding: number | null
          customer_name: string | null
          customer_phone: string | null
          days_until_due: number | null
          due_date: string | null
          invoice_date: string | null
          invoice_id: string | null
          invoice_number: string | null
          project_id: string | null
          project_number: string | null
          sales_person_id: string | null
          sales_person_name: string | null
          sales_person_whatsapp_number: string | null
          status: string | null
          total_amount: number | null
        }
        Relationships: []
      }
      v_digest_invoices_overdue_15d: {
        Row: {
          amount_outstanding: number | null
          customer_name: string | null
          customer_phone: string | null
          days_overdue: number | null
          due_date: string | null
          invoice_date: string | null
          invoice_id: string | null
          invoice_number: string | null
          project_id: string | null
          project_number: string | null
          sales_person_id: string | null
          sales_person_name: string | null
          sales_person_phone: string | null
          total_amount: number | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          }
          ]
      }
      v_digest_leads_closing_this_week: {
        Row: {
          customer_name: string | null
          estimated_size_kwp: number | null
          expected_close_date: string | null
          lead_id: string | null
          owner_name: string | null
        }
        Relationships: []
      }
      v_digest_leads_new_24h: {
        Row: {
          assigned_employee_id: string | null
          assigned_employee_name: string | null
          assigned_employee_phone: string | null
          city: string | null
          created_at: string | null
          customer_name: string | null
          estimated_size_kwp: number | null
          lead_id: string | null
          phone: string | null
          segment: Database["public"]["Enums"]["customer_segment"] | null
          source: Database["public"]["Enums"]["lead_source"] | null
        }
        Relationships: []
      }
      v_digest_leads_overdue: {
        Row: {
          close_overdue_days: number | null
          customer_name: string | null
          estimated_size_kwp: number | null
          expected_close_date: string | null
          followup_overdue_days: number | null
          lead_id: string | null
          next_followup_date: string | null
          owner_name: string | null
        }
        Relationships: []
      }
      v_digest_leads_stale_24h: {
        Row: {
          assigned_employee_id: string | null
          assigned_employee_name: string | null
          assigned_employee_phone: string | null
          customer_name: string | null
          hours_since_update: number | null
          lead_id: string | null
          phone: string | null
          status: Database["public"]["Enums"]["lead_status"] | null
          status_updated_at: string | null
        }
        Relationships: []
      }
      v_digest_leads_won_last_week: {
        Row: {
          closed_date: string | null
          customer_name: string | null
          estimated_size_kwp: number | null
          lead_id: string | null
          owner_name: string | null
        }
        Relationships: []
      }
      v_digest_leads_won_yesterday: {
        Row: {
          closed_date: string | null
          customer_name: string | null
          estimated_size_kwp: number | null
          lead_id: string | null
          owner_name: string | null
        }
        Relationships: []
      }
      v_digest_leave_pending: {
        Row: {
          days_pending: number | null
          department: string | null
          employee_code: string | null
          employee_id: string | null
          employee_name: string | null
          employee_whatsapp_number: string | null
          from_date: string | null
          leave_id: string | null
          leave_type: Database["public"]["Enums"]["leave_type"] | null
          manager_id: string | null
          manager_name: string | null
          manager_whatsapp_number: string | null
          reason: string | null
          submitted_at: string | null
          to_date: string | null
          total_days: number | null
        }
        Relationships: []
      }
      v_digest_milestones_overdue: {
        Row: {
          customer_name: string | null
          customer_phone: string | null
          days_overdue: number | null
          milestone_id: string | null
          milestone_name: string | null
          planned_end_date: string | null
          project_id: string | null
          project_manager_id: string | null
          project_manager_name: string | null
          project_manager_whatsapp_number: string | null
          project_number: string | null
          status: Database["public"]["Enums"]["milestone_status"] | null
          system_size_kwp: number | null
        }
        Relationships: []
      }
      v_digest_om_tickets_open_48h: {
        Row: {
          assignee_id: string | null
          assignee_name: string | null
          assignee_whatsapp_number: string | null
          created_at: string | null
          customer_name: string | null
          customer_phone: string | null
          hours_open: number | null
          project_id: string | null
          project_number: string | null
          severity: string | null
          sla_breached: boolean | null
          sla_deadline: string | null
          status: Database["public"]["Enums"]["ticket_status"] | null
          ticket_id: string | null
          ticket_number: string | null
          title: string | null
        }
        Relationships: []
      }
      v_digest_pos_pending_approval: {
        Row: {
          approval_status: string | null
          customer_name: string | null
          days_pending: number | null
          po_date: string | null
          po_id: string | null
          po_number: string | null
          prepared_by_id: string | null
          prepared_by_name: string | null
          prepared_by_whatsapp_number: string | null
          project_id: string | null
          project_number: string | null
          total_amount: number | null
          vendor_id: string | null
          vendor_is_msme: boolean | null
          vendor_name: string | null
        }
        Relationships: []
      }
      v_digest_projects_active_for_pm: {
        Row: {
          customer_name: string | null
          days_in_status: number | null
          project_id: string | null
          project_manager_id: string | null
          project_manager_name: string | null
          project_manager_whatsapp_number: string | null
          project_number: string | null
          status: Database["public"]["Enums"]["project_status"] | null
          status_sort_order: number | null
          system_size_kwp: number | null
        }
        Relationships: []
      }
      v_digest_projects_installs_today: {
        Row: {
          customer_name: string | null
          customer_phone: string | null
          planned_start_date: string | null
          project_id: string | null
          project_manager_name: string | null
          project_manager_phone: string | null
          project_number: string | null
          site_address_line1: string | null
          site_city: string | null
          site_supervisor_name: string | null
          site_supervisor_phone: string | null
          status: Database["public"]["Enums"]["project_status"] | null
          system_size_kwp: number | null
        }
        Relationships: []
      }
      v_digest_projects_overdue_commissioning: {
        Row: {
          actual_end_date: string | null
          customer_name: string | null
          customer_phone: string | null
          days_since_install: number | null
          project_id: string | null
          project_manager_name: string | null
          project_manager_phone: string | null
          project_number: string | null
          status: Database["public"]["Enums"]["project_status"] | null
          system_size_kwp: number | null
        }
        Relationships: []
      }
      v_digest_proposals_design_backlog: {
        Row: {
          city: string | null
          customer_name: string | null
          customer_phone: string | null
          estimated_size_kwp: number | null
          hours_in_draft: number | null
          lead_id: string | null
          prepared_by_id: string | null
          prepared_by_name: string | null
          prepared_by_whatsapp_number: string | null
          proposal_id: string | null
          proposal_number: string | null
          status_updated_at: string | null
        }
        Relationships: []
      }
      v_digest_proposals_silent_3d: {
        Row: {
          city: string | null
          customer_name: string | null
          customer_phone: string | null
          days_silent: number | null
          estimated_size_kwp: number | null
          lead_id: string | null
          prepared_by_id: string | null
          prepared_by_name: string | null
          prepared_by_whatsapp_number: string | null
          proposal_id: string | null
          proposal_number: string | null
          sales_person_id: string | null
          sales_person_name: string | null
          sales_person_whatsapp_number: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["proposal_status"] | null
        }
        Relationships: []
      }
      v_digest_tasks_done_24h: {
        Row: {
          assignee_name: string | null
          category: string | null
          completed_at: string | null
          customer_name: string | null
          entity_type: string | null
          id: string | null
          project_number: string | null
          title: string | null
        }
        Relationships: []
      }
      v_digest_vendor_payments_due_7d: {
        Row: {
          amount_outstanding: number | null
          amount_paid: number | null
          customer_name: string | null
          days_until_due: number | null
          payment_due_date: string | null
          po_date: string | null
          po_id: string | null
          po_number: string | null
          project_id: string | null
          project_number: string | null
          total_amount: number | null
          vendor_contact_person: string | null
          vendor_id: string | null
          vendor_is_msme: boolean | null
          vendor_name: string | null
          vendor_phone: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      _boq_caller_can_view_project: {
        Args: { p_project_id: string }
        Returns: boolean
      }
      approve_bom_import: {
        Args: { p_id: string; p_lines: Json; p_project_id: string }
        Returns: string
      }
      approve_pending_import: { Args: { p_id: string }; Returns: string }
      assign_orphan_invoice: {
        Args: {
          p_invoice_id: string
          p_made_by: string
          p_notes: string
          p_project_id: string
        }
        Returns: {
          cascaded_payment_count: number
          code: string
          success: boolean
        }[]
      }
      claim_zoho_voucher_batch: {
        Args: { p_limit?: number }
        Returns: {
          action: string
          amount: number
          category_code: string
          description: string
          expense_date: string
          expense_id: string
          queue_id: string
          retry_count: number
          voucher_number: string
          zoho_expense_id: string
          zoho_project_id: string
        }[]
      }
      compute_lead_margin_band: {
        Args: { p_lead_id: string }
        Returns: {
          band: string
          base_price: number
          bom_cost: number
          data_quality: string
          gross_margin: number
          site_expenses_est: number
        }[]
      }
      compute_po_totals: {
        Args: { p_po_id: string }
        Returns: {
          subtotal: number
          total_amount: number
          total_gst: number
        }[]
      }
      compute_project_margin: {
        Args: { p_project_id: string }
        Returns: {
          contract_value: number
          margin: number
          margin_pct: number
          total_boq_cost: number
          total_expenses: number
          total_invested: number
        }[]
      }
      confirm_project_review: {
        Args: {
          p_made_by: string
          p_new_contracted_value: number
          p_new_size_kwp: number
          p_project_id: string
        }
        Returns: {
          code: string
          success: boolean
        }[]
      }
      consume_inverter_oauth_state: {
        Args: { p_brand: string; p_state_token: string }
        Returns: {
          created_by: string
          credentials_id: string
        }[]
      }
      create_boi_po: {
        Args: {
          p_delivery_date: string
          p_delivery_place: string
          p_item_ids: string[]
          p_payment_terms: string
          p_prepared_by: string
          p_project_id: string
          p_transport: string
          p_vendor_name: string
        }
        Returns: {
          out_po_id: string
          out_po_number: string
        }[]
      }
      create_inverter_partition_for_month: {
        Args: { target_month: string }
        Returns: undefined
      }
      create_lead_activities_partition_for_month: {
        Args: { target_month: string }
        Returns: undefined
      }
      create_service_tickets_from_inverter_alerts: {
        Args: never
        Returns: number
      }
      current_app_role: {
        Args: never
        Returns: Database["public"]["Enums"]["app_role"]
      }
      current_employee_id: { Args: never; Returns: string }
      delete_boi_po: {
        Args: { p_po_id: string; p_revert: boolean }
        Returns: undefined
      }
      drop_expired_inverter_oauth_states: { Args: never; Returns: number }
      drop_old_inverter_partitions: { Args: never; Returns: undefined }
      enqueue_payment_escalations: { Args: never; Returns: number }
      enqueue_zoho_sync: {
        Args: {
          p_action: Database["public"]["Enums"]["zoho_sync_action"]
          p_entity_id: string
          p_entity_type: Database["public"]["Enums"]["zoho_sync_entity_type"]
        }
        Returns: undefined
      }
      exclude_orphan_invoice: {
        Args: { p_invoice_id: string; p_made_by: string; p_notes: string }
        Returns: {
          cascaded_payment_count: number
          code: string
          success: boolean
        }[]
      }
      fn_approve_leave_request: {
        Args: { p_request_id: string }
        Returns: undefined
      }
      fn_cascade_po_approval_to_boq: {
        Args: { p_po_id: string }
        Returns: undefined
      }
      fn_cascade_po_receipt_to_boq: {
        Args: { p_po_id: string }
        Returns: undefined
      }
      fn_get_po_bill_reconciliation: {
        Args: { p_project_id: string }
        Returns: {
          approval_status: string
          balance: number
          bill_count: number
          bill_status: string
          billed_amount: number
          paid_amount: number
          po_date: string
          po_id: string
          po_number: string
          po_status: string
          po_total: number
          vendor_is_msme: boolean
          vendor_name: string
        }[]
      }
      fn_plant_creds_key: { Args: never; Returns: string }
      generate_cashflow_snapshot: { Args: never; Returns: undefined }
      generate_doc_number: { Args: { doc_type: string }; Returns: string }
      generate_rfq_number: { Args: never; Returns: string }
      generate_voucher_number: {
        Args: { p_employee_id: string }
        Returns: string
      }
      get_amc_monthly_summary: {
        Args: never
        Returns: {
          completed_count: number
          scheduled_count: number
        }[]
      }
      get_boi_boq_items_masked: {
        Args: { p_boi_id: string }
        Returns: {
          actual_quantity: number | null
          actual_total_price: number | null
          actual_unit_price: number | null
          bill_status: string
          boi_id: string | null
          bom_line_id: string | null
          brand: string | null
          created_at: string
          dispatched_qty: number
          gst_rate: number
          gst_type: string
          hsn_code: string | null
          id: string
          item_category: string
          item_description: string
          line_number: number
          model: string | null
          notes: string | null
          price_book_id: string | null
          procurement_status: string
          project_id: string
          purchase_order_id: string | null
          quantity: number
          received_qty: number
          total_price: number
          unit: string
          unit_price: number
          updated_at: string
          vendor_id: string | null
          vendor_name: string | null
          voucher_no: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "project_boq_items"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_boi_status_totals: {
        Args: {
          p_category?: string
          p_project_id?: string
          p_search?: string
          p_vendor?: string
        }
        Returns: {
          line_count: number
          status: string
          total_amount: number
        }[]
      }
      get_bom_review_summary: { Args: never; Returns: Json }
      get_candidate_projects_for_zoho_customer: {
        Args: { p_zoho_name: string }
        Returns: {
          actual_end_date: string
          actual_start_date: string
          contracted_value: number
          customer_name: string
          net_cash_position: number
          project_id: string
          project_number: string
          status: string
          system_size_kwp: number
          system_type: string
          total_invoiced: number
          total_received: number
        }[]
      }
      get_company_cash_summary: {
        Args: never
        Returns: {
          active_po_value: number
          invested_count: number
          project_count: number
          total_invested: number
          total_receivables: number
        }[]
      }
      get_company_cash_summary_v2: {
        Args: never
        Returns: {
          open_reconciliation_count: number
          total_ap_bills: number
          total_ap_pos: number
          total_project_expenses_paid: number
          total_receivables: number
          zoho_monthly_company_expenses: number
        }[]
      }
      get_dashboard_year_summary: {
        Args: never
        Returns: {
          avg_margin_pct: number
          completed_count: number
          project_count: number
          total_contracted: number
          total_cost_erp: number
          year_bucket: string
        }[]
      }
      get_data_flag_summary: {
        Args: never
        Returns: {
          entity_type: string
          resolved_flags: number
          total_flags: number
          unresolved_flags: number
        }[]
      }
      get_data_quality_summary: { Args: never; Returns: Json }
      get_expected_orders: {
        Args: { window_days: number }
        Returns: {
          base_quote_price: number
          close_probability: number
          customer_name: string
          days_until: number
          derived_value: number
          estimated_size_kwp: number
          expected_close_date: string
          lead_id: string
          status: Database["public"]["Enums"]["lead_status"]
        }[]
      }
      get_expected_payments: {
        Args: { window_days: number }
        Returns: {
          amount: number
          customer_name: string
          days_until: number
          expected_payment_date: string
          milestone_name: string
          milestone_order: number
          project_id: string
          project_number: string
        }[]
      }
      get_expense_filtered_totals: {
        Args: {
          p_category_id?: string
          p_date_from?: string
          p_date_to?: string
          p_project_id?: string
          p_scope?: string
          p_search?: string
          p_status?: string
          p_submitted_by?: string
        }
        Returns: {
          expense_count: number
          total_amount: number
        }[]
      }
      get_expense_kpis: {
        Args: { p_employee_id: string; p_role: string }
        Returns: {
          approved_month_amt: number
          pending_action_amt: number
          submitted_count: number
          total_count: number
        }[]
      }
      get_financial_year: { Args: never; Returns: string }
      get_flag_count: {
        Args: { p_entity_id: string; p_entity_type: string }
        Returns: number
      }
      get_growatt_creds_for_project: {
        Args: { p_project_id: string }
        Returns: {
          password: string
          username: string
        }[]
      }
      get_inverters_due_for_poll: {
        Args: { batch_limit?: number }
        Returns: {
          brand: string
          id: string
          last_poll_at: string
          last_reading_at: string
          model: string
          monitoring_credentials_id: string
          monitoring_device_id: string
          monitoring_site_id: string
          polling_interval_minutes: number
          project_id: string
          rated_capacity_kw: number
          serial_number: string
        }[]
      }
      get_lead_stage_counts: {
        Args: { p_include_archived?: boolean }
        Returns: {
          lead_count: number
          status: Database["public"]["Enums"]["lead_status"]
          total_value: number
          weighted_value: number
        }[]
      }
      get_leave_balances_for_employee: {
        Args: { p_employee_id: string }
        Returns: {
          balance_days: number
          leave_type: Database["public"]["Enums"]["leave_type"]
        }[]
      }
      get_liaison_summary: {
        Args: never
        Returns: {
          awaiting_client: number
          ceig_in_process: number
          ceig_pending: number
          tneb_active: number
          total: number
        }[]
      }
      get_monthly_attendance_summary: {
        Args: { p_employee_id: string; p_month: number; p_year: number }
        Returns: {
          absent_days: number
          employee_id: string
          half_days: number
          holiday_days: number
          on_leave_days: number
          present_days: number
          total_marked_days: number
          work_from_home_days: number
        }[]
      }
      get_msme_aging_summary: {
        Args: never
        Returns: {
          bill_count: number
          bucket: string
          total_amount: number
        }[]
      }
      get_msme_due_count: { Args: { p_due_before: string }; Returns: number }
      get_my_employee_id: { Args: never; Returns: string }
      get_my_role: {
        Args: never
        Returns: Database["public"]["Enums"]["app_role"]
      }
      get_om_profitability: {
        Args: { p_end_date: string; p_start_date: string }
        Returns: {
          customer_name: string
          profit_loss: number
          project_id: string
          project_number: string
          sla_breach_count: number
          sla_compliance_pct: number
          sla_compliant_count: number
          system_size_kwp: number
          ticket_count: number
          ticket_parts_cost: number
          ticket_service_amount: number
        }[]
      }
      get_orphan_counts: {
        Args: never
        Returns: {
          deferred_count: number
          excluded_count: number
          excluded_total: number
          pending_invoice_count: number
          pending_invoice_total: number
          pending_payment_count: number
          pending_payment_total: number
        }[]
      }
      get_orphan_zoho_customer_summary: {
        Args: never
        Returns: {
          candidate_project_count: number
          invoice_count: number
          invoice_total: number
          payment_count: number
          payment_total: number
          zoho_customer_name: string
        }[]
      }
      get_payment_tracker_rows: {
        Args: never
        Returns: {
          completed_date: string
          contracted_value: number
          customer_name: string
          days_since_order: number
          latest_payment_date: string
          order_date: string
          order_date_source: string
          project_id: string
          project_number: string
          project_status: Database["public"]["Enums"]["project_status"]
          remaining: number
          total_invoice_sent: number
          total_invoiced: number
          total_received: number
        }[]
      }
      get_payments_expected_this_week: {
        Args: never
        Returns: {
          amount_due: number
          customer_name: string
          expected_payment_date: string
          follow_up_count: number
          milestone_name: string
          milestone_order: number
          project_id: string
          project_number: string
          week_total: number
        }[]
      }
      get_pending_import_children: {
        Args: { p_parent_id: string }
        Returns: {
          acdb_sn: string
          dcdb_sn: string
          id: string
          inverter_capacity_kw: number
          inverter_power_module_sn: string
          inverter_serial_number: string
          project_name: string
          system_size_kwp: number
        }[]
      }
      get_pending_leave_requests: {
        Args: never
        Returns: {
          applied_at: string
          days_requested: number
          employee_code: string
          employee_id: string
          from_date: string
          full_name: string
          id: string
          is_half_day: boolean
          leave_type: Database["public"]["Enums"]["leave_type"]
          reason: string
          to_date: string
        }[]
      }
      get_pipeline_close_window: {
        Args: { end_date: string; start_date: string }
        Returns: {
          lead_count: number
          total_kwp: number
          total_value: number
        }[]
      }
      get_pipeline_summary: {
        Args: never
        Returns: {
          proposal_count: number
          total_value: number
        }[]
      }
      get_plant_local_setup: {
        Args: { p_project_id: string }
        Returns: {
          acdb_sn: string
          datalogger_mac: string
          datalogger_pk: string
          dcdb_sn: string
          id: string
          internet_type: string
          jio_backup_sim: string
          jio_password: string
          jio_primary_sim: string
          local_admin_password: string
          local_admin_user: string
          local_login_ip: string
          local_user: string
          local_user_password: string
          notes: string
          project_id: string
        }[]
      }
      get_plant_monitoring_summary: {
        Args: never
        Returns: {
          brand_deye: number
          brand_fimer: number
          brand_flin_energy: number
          brand_fronius: number
          brand_goodwe: number
          brand_growatt: number
          brand_havells: number
          brand_huawei: number
          brand_other: number
          brand_polycab: number
          brand_sma: number
          brand_solis: number
          brand_sungrow: number
          missing_count: number
          total_count: number
        }[]
      }
      get_price_book_facets: { Args: never; Returns: Json }
      get_project_activities_summary: {
        Args: {
          p_from?: string
          p_project_id?: string
          p_stage_id?: string
          p_to?: string
        }
        Returns: {
          distinct_projects: number
          total_activities: number
          total_contractor: number
          total_os: number
          total_se: number
        }[]
      }
      get_project_boq_items_masked: {
        Args: { p_project_id: string }
        Returns: {
          actual_quantity: number | null
          actual_total_price: number | null
          actual_unit_price: number | null
          bill_status: string
          boi_id: string | null
          bom_line_id: string | null
          brand: string | null
          created_at: string
          dispatched_qty: number
          gst_rate: number
          gst_type: string
          hsn_code: string | null
          id: string
          item_category: string
          item_description: string
          line_number: number
          model: string | null
          notes: string | null
          price_book_id: string | null
          procurement_status: string
          project_id: string
          purchase_order_id: string | null
          quantity: number
          received_qty: number
          total_price: number
          unit: string
          unit_price: number
          updated_at: string
          vendor_id: string | null
          vendor_name: string | null
          voucher_no: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "project_boq_items"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_project_cable_summary: {
        Args: { p_project_id: string }
        Returns: {
          material_type: string
          record_count: number
          total_meters: number
        }[]
      }
      get_project_completion_pct: {
        Args: { p_project_id: string }
        Returns: number
      }
      get_project_financials: { Args: { p_project_id: string }; Returns: Json }
      get_project_payment_overview: {
        Args: never
        Returns: {
          completion_pct: number
          contracted_value: number
          customer_name: string
          expected_payment_date: string
          next_milestone_amount: number
          next_milestone_name: string
          next_milestone_pct: number
          outstanding: number
          payment_stage: string
          pm_name: string
          project_id: string
          project_number: string
          project_pnl: number
          project_status: Database["public"]["Enums"]["project_status"]
          total_po_cost: number
          total_received: number
          total_site_expenses: number
        }[]
      }
      get_project_profitability: {
        Args: { p_project_id?: string }
        Returns: {
          cost_erp: number
          cost_expenses: number
          cost_po: number
          margin_pct: number
          project_id: string
          revenue_erp: number
        }[]
      }
      get_project_profitability_v2: {
        Args: { p_project_id?: string }
        Returns: {
          contracted_value: number
          customer_name: string
          margin_amount: number
          margin_pct: number
          project_id: string
          project_number: string
          status: string
          total_ap_outstanding: number
          total_ar_outstanding: number
          total_billed: number
          total_cost: number
          total_expenses: number
          total_expenses_paid: number
          total_invoiced: number
          total_received: number
          total_vendor_paid: number
        }[]
      }
      get_project_review_counts: {
        Args: never
        Returns: {
          all_projects: number
          confirmed: number
          duplicate: number
          needs_review: number
        }[]
      }
      get_project_status_summary: {
        Args: { p_fy?: string }
        Returns: {
          project_count: number
          status: string
          total_kwp: number
        }[]
      }
      get_projects_without_today_report: {
        Args: never
        Returns: {
          customer_name: string
          project_id: string
          project_number: string
          status: Database["public"]["Enums"]["project_status"]
        }[]
      }
      get_purchase_order_status_counts: {
        Args: never
        Returns: {
          active_count: number
          pending_count: number
          pending_deliveries: number
        }[]
      }
      get_purchase_project_rollup: {
        Args: never
        Returns: {
          boi_total: number
          expenses_total: number
          profit_pct: number
          project_budget: number
          project_id: string
          project_name: string
          system_size: number
        }[]
      }
      get_purchase_request_aggregates: {
        Args: { p_project_ids: string[] }
        Returns: {
          item_count: number
          items_order_placed: number
          items_ready: number
          items_received: number
          items_yet_to_place: number
          po_count: number
          project_id: string
          total_amount: number
          total_with_tax: number
        }[]
      }
      get_receivables_reconciliation: {
        Args: never
        Returns: {
          customer_name: string
          invoice_count: number
          last_payment_date: string
          outstanding: number
          overdue_count: number
          project_id: string
          project_number: string
          project_status: string
          total_invoiced: number
          total_paid: number
        }[]
      }
      get_referral_commission_lifetime: {
        Args: never
        Returns: {
          total: number
        }[]
      }
      get_referral_commission_this_month: {
        Args: never
        Returns: {
          total: number
        }[]
      }
      get_salary_benchmark_report: {
        Args: never
        Returns: {
          delta_pct: number
          employee_id: string
          employee_name: string
          gross_monthly: number
          market_median: number
          market_p25: number
          market_p75: number
          recommendation: string
          role: string
          source: string
        }[]
      }
      get_service_ticket_amount_total: { Args: never; Returns: number }
      get_service_ticket_kpis: {
        Args: never
        Returns: {
          closed_count: number
          open_count: number
          total_amount: number
        }[]
      }
      get_team_attendance_for_month: {
        Args: { p_month: number; p_year: number }
        Returns: {
          attendance_id: string
          check_in_time: string
          check_out_time: string
          date: string
          employee_code: string
          employee_id: string
          full_name: string
          notes: string
          status: string
        }[]
      }
      get_won_value_mtd: {
        Args: never
        Returns: {
          won_count: number
          won_value: number
        }[]
      }
      gsheet_apply_projects: {
        Args: { p_dry_run?: boolean; p_run_id: string; p_source: string }
        Returns: Json
      }
      gsheet_apply_records: {
        Args: { p_dry_run?: boolean; p_run_id: string; p_source: string }
        Returns: Json
      }
      gsheet_apply_snapshot: {
        Args: {
          p_rows: Json
          p_run_id: string
          p_source: string
          p_tab: string
        }
        Returns: Json
      }
      gsheet_blank: { Args: { p: string }; Returns: boolean }
      gsheet_date: { Args: { p: string }; Returns: string }
      gsheet_map_status: {
        Args: { p: string }
        Returns: Database["public"]["Enums"]["project_status"]
      }
      gsheet_norm: { Args: { p: string }; Returns: string }
      gsheet_num: { Args: { p: string }; Returns: number }
      gsheet_person: { Args: { p: string }; Returns: string }
      gsheet_sync_tick: { Args: never; Returns: undefined }
      haversine_distance_m: {
        Args: { lat1: number; lat2: number; lon1: number; lon2: number }
        Returns: number
      }
      increment_boq_dispatched_qty: {
        Args: { p_boq_item_id: string; p_delta: number }
        Returns: number
      }
      increment_partner_commission: {
        Args: { p_amount: number; p_partner_id: string }
        Returns: number
      }
      link_pending_import_to_project: {
        Args: { p_import_id: string; p_project_id: string }
        Returns: string
      }
      list_bucket_objects: {
        Args: { p_bucket: string; p_limit?: number; p_prefixes: string[] }
        Returns: {
          created_at: string
          id: string
          metadata: Json
          name: string
        }[]
      }
      list_expense_employees: {
        Args: never
        Returns: {
          full_name: string
          id: string
          is_active: boolean
        }[]
      }
      list_pending_imports: {
        Args: {
          p_limit?: number
          p_match_confidence?: string
          p_offset?: number
          p_portal_brand?: string
          p_query?: string
          p_source_status?: string
          p_source_year?: number
          p_status_review?: string
        }
        Returns: {
          acdb_sn: string
          actual_cost: number
          address_line1: string
          amc_type: string
          amc_visits: Json
          category: string
          child_count: number
          city: string
          commissioning_date: string
          contact_email: string
          contact_name: string
          contact_phone: string
          create_amc_contract: boolean
          datalogger_mac: string
          datalogger_pk: string
          dcdb_sn: string
          folder_link: string
          google_maps_url: string
          id: string
          import_error: string
          imported_project_id: string
          industry: string
          internet_type: string
          inverter_capacity_kw: number
          inverter_make: string
          inverter_model: string
          inverter_power_module_sn: string
          inverter_qty: number
          inverter_serial_number: string
          is_multi_inverter_parent: boolean
          jio_backup_sim: string
          jio_password: string
          jio_primary_sim: string
          local_admin_password: string
          local_admin_user: string
          local_login_ip: string
          local_user: string
          local_user_password: string
          match_confidence: string
          match_score: number
          matched_customer_name: string
          matched_project_id: string
          mounting_type: string
          net_meter: string
          normalized_name: string
          panel_make: string
          panel_model: string
          panel_qty: number
          panel_wattage: number
          parent_import_id: string
          pincode: string
          portal_brand: string
          portal_password: string
          portal_url: string
          portal_username: string
          profit_inr: number
          project_cost: number
          project_name: string
          rejection_reason: string
          remarks: string
          reviewed_at: string
          source_sheets: Json
          source_status: string
          source_year: number
          state: string
          status_review: string
          system_size_kwp: number
          system_type: string
          total_count: number
        }[]
      }
      lock_stale_reports: { Args: never; Returns: undefined }
      mark_dc_boq_items_delivered: {
        Args: { p_dc_id: string }
        Returns: number
      }
      mark_project_duplicate: {
        Args: {
          p_made_by: string
          p_notes: string
          p_project_a_id: string
          p_project_b_id: string
        }
        Returns: {
          code: string
          deleted_project_id: string
          deleted_score: number
          kept_project_id: string
          kept_score: number
          success: boolean
        }[]
      }
      match_project_by_name: {
        Args: { p_limit?: number; p_name: string }
        Returns: {
          customer_name: string
          project_id: string
          project_number: string
          score: number
        }[]
      }
      next_amc_contract_number: {
        Args: { p_category: string }
        Returns: string
      }
      next_boi_po_number: { Args: never; Returns: string }
      next_dc_number: { Args: { p_project_id: string }; Returns: string }
      next_ticket_number: { Args: never; Returns: string }
      plant_monitoring_detect_brand: {
        Args: { portal_url: string }
        Returns: string
      }
      rag_search: {
        Args: {
          min_sim?: number
          query_embedding: string
          source_types?: string[]
          top_k?: number
        }
        Returns: {
          content: string
          heading_path: string[]
          id: string
          metadata: Json
          similarity: number
          source_id: string
          source_path: string
          source_type: string
        }[]
      }
      reassign_orphan_invoice: {
        Args: {
          p_invoice_id: string
          p_made_by: string
          p_new_project_id: string
          p_notes: string
        }
        Returns: {
          cascaded_payment_count: number
          code: string
          success: boolean
        }[]
      }
      recalc_vendor_bill_totals: {
        Args: { p_bill_id: string }
        Returns: undefined
      }
      reject_pending_import: {
        Args: { p_id: string; p_reason?: string }
        Returns: undefined
      }
      rollup_inverter_readings_daily: { Args: never; Returns: undefined }
      rollup_inverter_readings_hourly: { Args: never; Returns: undefined }
      score_project_data_richness: {
        Args: { p_project_id: string }
        Returns: number
      }
      search_companies: {
        Args: {
          p_dir?: string
          p_limit?: number
          p_offset?: number
          p_query?: string
          p_segment?: string
          p_sort?: string
        }
        Returns: {
          city: string
          created_at: string
          gstin: string
          id: string
          industry: string
          name: string
          owner_id: string
          segment: string
          state: string
          total_count: number
        }[]
      }
      search_contacts: {
        Args: {
          p_dir?: string
          p_lifecycle_stage?: string
          p_limit?: number
          p_offset?: number
          p_query?: string
          p_sort?: string
        }
        Returns: {
          contact_company_roles: Json
          created_at: string
          designation: string
          email: string
          first_name: string
          id: string
          last_name: string
          lifecycle_stage: string
          name: string
          phone: string
          total_count: number
        }[]
      }
      search_contacts_lite: {
        Args: { p_limit?: number; p_query?: string }
        Returns: {
          email: string
          id: string
          name: string
          phone: string
        }[]
      }
      search_inventory_stock_pieces: {
        Args: {
          p_category?: string
          p_condition?: string
          p_is_cut_length?: boolean
          p_is_scrap?: boolean
          p_limit?: number
          p_location?: string
          p_offset?: number
          p_project_id?: string
          p_query?: string
        }
        Returns: {
          brand: string
          condition: string
          created_at: string
          current_length_m: number
          current_location: string
          dc_item_id: string
          grn_id: string
          id: string
          installed_at: string
          installed_at_project_id: string
          installed_by: string
          is_cut_length: boolean
          is_scrap: boolean
          item_category: string
          item_description: string
          minimum_usable_length_m: number
          model: string
          notes: string
          original_length_m: number
          project_customer_name: string
          project_id: string
          project_number: string
          purchase_order_id: string
          scrap_reason: string
          scrapped_at: string
          serial_number: string
          unit_cost: number
          updated_at: string
          warehouse_location: string
        }[]
      }
      search_invoices: {
        Args: { p_limit?: number; p_query?: string; p_status?: string }
        Returns: {
          ack_date: string
          ack_number: string
          amount_outstanding: number
          amount_paid: number
          attribution_status: string
          created_at: string
          customer_name: string
          description: string
          due_date: string
          e_invoice_error: string
          e_invoice_status: string
          erp_created: boolean
          escalation_level: number
          excluded_from_cash: boolean
          gst_supply_amount: number
          gst_works_amount: number
          id: string
          invoice_date: string
          invoice_number: string
          invoice_type: string
          irn: string
          last_escalated_at: string
          legal_flagged: boolean
          legal_flagged_at: string
          milestone_name: string
          notes: string
          paid_at: string
          payment_schedule_id: string
          pdf_storage_path: string
          project_id: string
          project_number: string
          proposal_id: string
          raised_by: string
          sent_at: string
          sent_via: string
          signed_qr_code: string
          source: string
          status: string
          subtotal_supply: number
          subtotal_works: number
          tax_amount: number
          total_amount: number
          zoho_customer_gst_treatment: string
          zoho_customer_id: string
          zoho_customer_name: string
          zoho_invoice_id: string
        }[]
      }
      search_leads_by_query: {
        Args: {
          p_archived_only?: boolean
          p_assigned_to?: string
          p_close_from?: string
          p_close_to?: string
          p_dir?: string
          p_exclude_converted?: boolean
          p_external_partner_ids?: string[]
          p_include_archived?: boolean
          p_kwp_max?: number
          p_kwp_min?: number
          p_limit?: number
          p_no_referrer?: boolean
          p_offset?: number
          p_query?: string
          p_referred_by_clients?: boolean
          p_referrer_id?: string
          p_referrer_ids?: string[]
          p_segment?: string
          p_sort?: string
          p_source?: string
          p_statuses?: string[]
        }
        Returns: {
          address_line1: string
          ai_score: number
          ai_score_reason: string
          assigned_to: string
          assigned_to_name: string
          city: string
          close_probability: number
          closed_date: string
          company_id: string
          company_name: string
          created_at: string
          customer_name: string
          email: string
          estimated_size_kwp: number
          expected_close_date: string
          id: string
          is_archived: boolean
          is_qualified: boolean
          next_followup_date: string
          phone: string
          pincode: string
          project_name: string
          referrer_is_internal: boolean
          referrer_name: string
          segment: string
          source: string
          state: string
          status: string
          total_count: number
          weighted_value: number
        }[]
      }
      search_partners: {
        Args: {
          p_is_active?: boolean
          p_limit?: number
          p_offset?: number
          p_partner_type?: string
          p_query?: string
        }
        Returns: {
          agreement_end_date: string
          agreement_start_date: string
          agreement_storage_path: string
          annual_commission_ytd: number
          bank_account_number: string
          bank_ifsc: string
          commission_rate: number
          commission_type: string
          contact_person: string
          created_at: string
          default_commission_pct: number
          deleted_at: string
          email: string
          id: string
          is_active: boolean
          is_internal: boolean
          leads_converted_count: number
          leads_referred_count: number
          lifetime_commission: number
          lifetime_referrals: number
          pan_number: string
          partner_name: string
          partner_type: string
          phone: string
          portal_token: string
          tds_applicable: boolean
          total_commission_paid: number
          total_count: number
          updated_at: string
          whatsapp: string
        }[]
      }
      search_payments: {
        Args: {
          p_limit?: number
          p_offset?: number
          p_query?: string
          p_type?: string
        }
        Returns: {
          amount: number
          bank_name: string
          cheque_date: string
          created_at: string
          customer_name: string
          id: string
          invoice_id: string
          is_advance: boolean
          notes: string
          payment_date: string
          payment_method: string
          payment_reference: string
          project_id: string
          project_number: string
          receipt_number: string
          receipt_pdf_path: string
          recorded_by: string
        }[]
      }
      search_plant_monitoring_credentials: {
        Args: {
          p_brand?: string
          p_limit?: number
          p_offset?: number
          p_project_id?: string
          p_query?: string
        }
        Returns: {
          commissioning_report_id: string
          created_at: string
          created_by: string
          deleted_at: string
          deleted_by: string
          id: string
          inverter_brand: string
          notes: string
          password: string
          portal_url: string
          project_customer_name: string
          project_id: string
          project_number: string
          total_count: number
          updated_at: string
          updated_by: string
          username: string
        }[]
      }
      search_projects_for_duplicate_pick: {
        Args: { p_exclude_id: string; p_limit?: number; p_query: string }
        Returns: {
          customer_name: string
          id: string
          project_number: string
          system_size_kwp: number
        }[]
      }
      search_projects_for_orphan_attribution: {
        Args: { p_limit?: number; p_query: string }
        Returns: {
          actual_end_date: string
          actual_start_date: string
          contracted_value: number
          customer_name: string
          id: string
          project_number: string
          status: Database["public"]["Enums"]["project_status"]
          system_size_kwp: number
          system_type: string
        }[]
      }
      search_projects_for_review: {
        Args: {
          p_limit?: number
          p_offset?: number
          p_query?: string
          p_tab: string
        }
        Returns: {
          contracted_value: number
          created_at: string
          customer_name: string
          hubspot_deal_id: string
          id: string
          lead_id: string
          notes: string
          project_number: string
          proposal_financials_invalidated: boolean
          proposal_id: string
          proposal_notes: string
          proposal_system_size_uncertain: boolean
          review_status: string
          system_size_kwp: number
          total_count: number
        }[]
      }
      search_projects_lite: {
        Args: { p_limit?: number; p_query?: string }
        Returns: {
          customer_name: string
          id: string
          order_date: string
          project_name: string
          project_number: string
          status: string
        }[]
      }
      search_proposals: {
        Args: {
          p_dir?: string
          p_is_budgetary?: boolean
          p_limit?: number
          p_offset?: number
          p_query?: string
          p_sort?: string
          p_status?: string
          p_system_type?: string
        }
        Returns: {
          created_at: string
          gross_margin_pct: number
          id: string
          is_budgetary: boolean
          lead_company_name: string
          lead_customer_name: string
          lead_id: string
          lead_phone: string
          lead_project_name: string
          margin_approval_required: boolean
          margin_approved_by: string
          proposal_number: string
          revision_number: number
          status: Database["public"]["Enums"]["proposal_status"]
          system_size_kwp: number
          system_type: Database["public"]["Enums"]["system_type"]
          total_after_discount: number
          total_count: number
          valid_until: string
        }[]
      }
      search_vendors: {
        Args: { p_limit?: number; p_query: string }
        Returns: {
          company_name: string
          contact_person: string
          email: string
          id: string
          phone: string
        }[]
      }
      seed_pending_project_import: { Args: { p_data: Json }; Returns: string }
      show_limit: { Args: never; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      undo_project_review: {
        Args: { p_made_by: string; p_project_id: string }
        Returns: {
          code: string
          success: boolean
        }[]
      }
      update_pending_import_field: {
        Args: { p_field: string; p_id: string; p_value: string }
        Returns: undefined
      }
      update_storage_mime_type: {
        Args: { p_bucket: string; p_mime: string; p_path: string }
        Returns: undefined
      }
      upsert_plant_monitoring_credential: {
        Args: {
          p_id: string
          p_inverter_brand?: string
          p_notes?: string
          p_password: string
          p_portal_url: string
          p_project_id: string
          p_username: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role:
        | "founder"
        | "hr_manager"
        | "sales_engineer"
        | "project_manager"
        | "site_supervisor"
        | "om_technician"
        | "finance"
        | "customer"
        | "designer"
        | "purchase_officer"
        | "marketing_manager"
      bug_report_category: "bug" | "feature_request" | "question" | "other"
      bug_report_severity: "low" | "medium" | "high"
      bug_report_status: "open" | "in_progress" | "resolved"
      customer_segment: "residential" | "commercial" | "industrial"
      delay_responsibility:
        | "shiroi"
        | "client"
        | "vendor"
        | "discom"
        | "weather"
        | "ceig"
        | "other"
      gst_type: "supply" | "works_contract"
      lead_source:
        | "referral"
        | "website"
        | "builder_tie_up"
        | "channel_partner"
        | "cold_call"
        | "exhibition"
        | "social_media"
        | "walkin"
      lead_status:
        | "new"
        | "contacted"
        | "quick_quote_sent"
        | "site_survey_scheduled"
        | "site_survey_done"
        | "design_in_progress"
        | "proposal_sent"
        | "design_confirmed"
        | "detailed_proposal_sent"
        | "negotiation"
        | "closure_soon"
        | "won"
        | "converted"
        | "lost"
        | "on_hold"
        | "disqualified"
      leave_type:
        | "casual"
        | "sick"
        | "earned"
        | "maternity"
        | "paternity"
        | "compensatory"
        | "loss_of_pay"
        | "other"
      material_requisition_status:
        | "pending"
        | "approved"
        | "converted"
        | "rejected"
      material_requisition_urgency: "normal" | "urgent" | "critical"
      milestone_status:
        | "pending"
        | "in_progress"
        | "completed"
        | "blocked"
        | "skipped"
      om_contract_status:
        | "quoted"
        | "active"
        | "expired"
        | "cancelled"
        | "renewal_pending"
      project_status:
        | "order_received"
        | "yet_to_start"
        | "in_progress"
        | "completed"
        | "holding_shiroi"
        | "holding_client"
        | "waiting_net_metering"
        | "meter_client_scope"
      proposal_status:
        | "draft"
        | "sent"
        | "viewed"
        | "negotiating"
        | "accepted"
        | "rejected"
        | "expired"
        | "superseded"
      reconciliation_entity_type:
        | "project_totals"
        | "vendor_ap_total"
        | "customer_ar_total"
        | "cash_balance"
      reconciliation_status:
        | "open"
        | "acknowledged"
        | "resolved"
        | "accepted_drift"
      scope_owner: "shiroi" | "client" | "builder" | "excluded"
      system_type: "on_grid" | "hybrid" | "off_grid"
      ticket_status:
        | "open"
        | "assigned"
        | "in_progress"
        | "resolved"
        | "closed"
        | "escalated"
      vendor_bill_status:
        | "draft"
        | "pending"
        | "partially_paid"
        | "paid"
        | "cancelled"
      zoho_sync_action: "create" | "update" | "delete"
      zoho_sync_entity_type:
        | "contact"
        | "vendor"
        | "project"
        | "invoice"
        | "customer_payment"
        | "purchase_order"
        | "vendor_bill"
        | "vendor_payment"
        | "expense"
      zoho_sync_status: "pending" | "syncing" | "synced" | "failed" | "skipped"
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
      app_role: [
        "founder",
        "hr_manager",
        "sales_engineer",
        "project_manager",
        "site_supervisor",
        "om_technician",
        "finance",
        "customer",
        "designer",
        "purchase_officer",
        "marketing_manager"
      ],
      bug_report_category: ["bug", "feature_request", "question", "other"],
      bug_report_severity: ["low", "medium", "high"],
      bug_report_status: ["open", "in_progress", "resolved"],
      customer_segment: ["residential", "commercial", "industrial"],
      delay_responsibility: [
        "shiroi",
        "client",
        "vendor",
        "discom",
        "weather",
        "ceig",
        "other"
      ],
      gst_type: ["supply", "works_contract"],
      lead_source: [
        "referral",
        "website",
        "builder_tie_up",
        "channel_partner",
        "cold_call",
        "exhibition",
        "social_media",
        "walkin"
      ],
      lead_status: [
        "new",
        "contacted",
        "quick_quote_sent",
        "site_survey_scheduled",
        "site_survey_done",
        "design_in_progress",
        "proposal_sent",
        "design_confirmed",
        "detailed_proposal_sent",
        "negotiation",
        "closure_soon",
        "won",
        "converted",
        "lost",
        "on_hold",
        "disqualified"
      ],
      leave_type: [
        "casual",
        "sick",
        "earned",
        "maternity",
        "paternity",
        "compensatory",
        "loss_of_pay",
        "other"
      ],
      material_requisition_status: [
        "pending",
        "approved",
        "converted",
        "rejected"
      ],
      material_requisition_urgency: ["normal", "urgent", "critical"],
      milestone_status: [
        "pending",
        "in_progress",
        "completed",
        "blocked",
        "skipped"
      ],
      om_contract_status: [
        "quoted",
        "active",
        "expired",
        "cancelled",
        "renewal_pending"
      ],
      project_status: [
        "order_received",
        "yet_to_start",
        "in_progress",
        "completed",
        "holding_shiroi",
        "holding_client",
        "waiting_net_metering",
        "meter_client_scope"
      ],
      proposal_status: [
        "draft",
        "sent",
        "viewed",
        "negotiating",
        "accepted",
        "rejected",
        "expired",
        "superseded"
      ],
      reconciliation_entity_type: [
        "project_totals",
        "vendor_ap_total",
        "customer_ar_total",
        "cash_balance"
      ],
      reconciliation_status: [
        "open",
        "acknowledged",
        "resolved",
        "accepted_drift"
      ],
      scope_owner: ["shiroi", "client", "builder", "excluded"],
      system_type: ["on_grid", "hybrid", "off_grid"],
      ticket_status: [
        "open",
        "assigned",
        "in_progress",
        "resolved",
        "closed",
        "escalated"
      ],
      vendor_bill_status: [
        "draft",
        "pending",
        "partially_paid",
        "paid",
        "cancelled"
      ],
      zoho_sync_action: ["create", "update", "delete"],
      zoho_sync_entity_type: [
        "contact",
        "vendor",
        "project",
        "invoice",
        "customer_payment",
        "purchase_order",
        "vendor_bill",
        "vendor_payment",
        "expense"
      ],
      zoho_sync_status: ["pending", "syncing", "synced", "failed", "skipped"],
    },
  },
} as const
