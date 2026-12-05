# frozen_string_literal: true

module MermaidMacro
  class HookListener < Redmine::Hook::ViewListener
    def view_layouts_base_html_head(context)
      fa_icon_pack_path = path_to_asset('plugin_assets/redmica_ui_extension/mermaid_macro/icon_packs/fa.json')
      mdi_icon_pack_path = path_to_asset('plugin_assets/redmica_ui_extension/mermaid_macro/icon_packs/mdi.json')
      logos_icon_pack_path = path_to_asset('plugin_assets/redmica_ui_extension/mermaid_macro/icon_packs/logos.json')

      stylesheet_link_tag('mermaid_macro/mermaid_macro', plugin: 'redmica_ui_extension') +
        javascript_include_tag('mermaid_macro/mermaid.min.js', plugin: 'redmica_ui_extension') +
        javascript_include_tag(
          'mermaid_macro/mermaid_macro.js',
          plugin: 'redmica_ui_extension',
          data: {
            icon_pack_fa_enabled: Setting.enabled_redmica_ui_extension_feature?('mermaid_icon_pack_fa') ? 1 : 0,
            icon_pack_fa_path: fa_icon_pack_path,
            icon_pack_mdi_enabled: Setting.enabled_redmica_ui_extension_feature?('mermaid_icon_pack_mdi') ? 1 : 0,
            icon_pack_mdi_path: mdi_icon_pack_path,
            icon_pack_logos_enabled: Setting.enabled_redmica_ui_extension_feature?('mermaid_icon_pack_logos') ? 1 : 0,
            icon_pack_logos_path: logos_icon_pack_path
          }
        )
    end
  end
end
