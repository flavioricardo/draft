<?php
/**
 * Title: Post meta
 * Slug: draft/hidden-post-meta
 * Inserter: no
 *
 * @package Draft
 */

?>
<!-- wp:group {"style":{"spacing":{"blockGap":"0.3em"}},"textColor":"muted","fontSize":"small","layout":{"type":"flex","flexWrap":"wrap"}} -->
<div class="wp-block-group has-muted-color has-text-color has-small-font-size">
	<!-- wp:post-date /-->

	<!-- wp:paragraph -->
	<p><?php echo esc_html_x( 'by', 'post author prefix', 'draft' ); ?></p>
	<!-- /wp:paragraph -->

	<!-- wp:post-author-name {"isLink":true} /-->

	<!-- wp:post-terms {"term":"category","prefix":"<?php /* translators: Keep the trailing space: it separates the prefix from the category names. */ echo esc_attr_x( 'in ', 'post category prefix', 'draft' ); ?>"} /-->
</div>
<!-- /wp:group -->
