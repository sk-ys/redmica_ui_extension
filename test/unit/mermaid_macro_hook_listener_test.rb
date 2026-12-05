# frozen_string_literal: true

require_relative '../../../../test/test_helper'

class MermaidMacroHookListenerTest < Redmine::HelperTest
  def test_view_layouts_base_html_head_sets_icon_pack_data_attributes
    with_settings :plugin_redmica_ui_extension => {'mermaid_icon_pack_fa' => {'enabled' => '0'},
                                                   'mermaid_icon_pack_mdi' => {'enabled' => '1'},
                                                   'mermaid_icon_pack_logos' => {'enabled' => '0'}} do
      html = MermaidMacro::HookListener.send(:new).view_layouts_base_html_head({})

      assert_includes html, 'data-icon-pack-fa-enabled="0"'
      assert_includes html, 'data-icon-pack-fa-path='
      assert_includes html, 'icon_packs/fa'
      assert_includes html, 'data-icon-pack-mdi-enabled="1"'
      assert_includes html, 'data-icon-pack-mdi-path='
      assert_includes html, 'icon_packs/mdi'
      assert_includes html, 'data-icon-pack-logos-enabled="0"'
      assert_includes html, 'data-icon-pack-logos-path='
      assert_includes html, 'icon_packs/logos'
    end
  end
end
