<?php
/**
 * Draft theme functions.
 *
 * Block themes get most features from theme.json. This file only loads
 * style.css, so a project can add CSS there without touching PHP.
 *
 * @package Draft
 */

/**
 * Load style.css in the editor.
 */
function draft_setup() {
	add_editor_style( 'style.css' );
}
add_action( 'after_setup_theme', 'draft_setup' );

/**
 * Load style.css on the front end.
 */
function draft_enqueue_styles() {
	wp_enqueue_style(
		'draft-style',
		get_stylesheet_uri(),
		array(),
		wp_get_theme()->get( 'Version' )
	);
}
add_action( 'wp_enqueue_scripts', 'draft_enqueue_styles' );
