<?php
/**
 * Draft Blocks theme functions.
 *
 * Block themes get most features from theme.json. This file loads
 * style.css, so a project can add CSS there without touching PHP, and adds
 * the one notice the comment blocks lack.
 *
 * @package Draft_Blocks
 */

/**
 * Load style.css in the editor.
 */
function draft_blocks_setup() {
	add_editor_style( 'style.css' );
}
add_action( 'after_setup_theme', 'draft_blocks_setup' );

/**
 * Load style.css on the front end.
 */
function draft_blocks_enqueue_styles() {
	wp_enqueue_style(
		'draft-blocks-style',
		get_stylesheet_uri(),
		array(),
		wp_get_theme()->get( 'Version' )
	);
}
add_action( 'wp_enqueue_scripts', 'draft_blocks_enqueue_styles' );

/**
 * Say that comments are closed when a post already has comments.
 *
 * The comment form block prints nothing when comments are closed, so the
 * existing comments would end with no explanation. Posts without comments
 * stay silent, as in classic themes.
 */
function draft_blocks_comments_closed() {
	$post = get_post();
	if ( $post && get_comments_number( $post ) && post_type_supports( $post->post_type, 'comments' ) ) {
		echo '<p class="comments-closed">' . esc_html__( 'Comments are closed.', 'draft-blocks' ) . '</p>';
	}
}
add_action( 'comment_form_comments_closed', 'draft_blocks_comments_closed' );
