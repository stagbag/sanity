import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'

export default defineConfig({
  name: 'default',
  title: 'beverage2000.net',

  projectId: 'g4thx2us',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types:[

		{
			title:"Gallery Item",
			name:"galleryItem",
			type:"document",
			fields: [
				{
				title: "Title",
				name:  "title",
				type:"string"
				},
				{
				title:"Slug",
				name:"slug",
				type:"slug",
				description:"Auto-generate a slug based on title",
				options:{
					source:'title',
					slugify: input => input.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '-').toLowerCase().slice(0,24)
				}
				},
				{
				title:"Date",
				name:"date",
				type:"date",
				options: {
             		dateFormat: "MM-DD-YYYY"
            	}
				},
				{
				title:"Full Size Image",
            	name: "fullsize",
            	type: "image",
				options: {
					hotspot:false
				}
          		},
				{
				title:"Preview Image",
				name:"preview",
				type:"image",
				description:"under600x600 please!",
				options: {
					hotspot:true
				}
				},
				{
				title:"Media",
				name:"media",
				type:"string"
				},
				{
				title: "Tags",
				name: "tags",
				type:"array",
				of: [
					{
						type: "string"
					}
				]
				},
				{
				name: "videoSrc",
				title: "Video Source",
				type: "file"
				},
				{
				title: "Block Content",
				name: "block",
				type:"array",
				of: [{type: "block"}]
				}
			]
		},

//would start comment here
      //CONTENT TYPE: BLOG POST
		{
        title: "Blog Post",
        name: "blogpost",
        type: "document",
        fields: [
          {
            title: "Post Title",
            name: "title",
            type:"string"
          },
          {
            title: "Slug",
            name: "slug",
            type: "slug",
            description: "Click the generate button to auto-create a slug from the title.",
            options: {
              source: 'title',
              slugify: input => input.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '-').toLowerCase().slice(0,24)
            }
          },
          {
            title: "Post date",
            name: "publishedAt",
            type:"datetime",
            options: {
              dateFormat: "MM-DD-YYYY"
            }
          },
          {
            name: "Image",
            type: "image",
			options: {
				hotspot:true
			}
          },
		  {
 			title: "Content", 
  			name: "content",
  			type: "array", 
  			of: [{type: "block"}]
		  }
          
          
        ] //end fields
      }, // END POST TYPE: BLOG POST

      {  // START POST TYPE: IMAGE DOCUMENT
	    title: "Image",
        name: "img",
        type: "document",
        fields: [
          {
            title: "Image Name",
            name: "name",
            type:"string"
          },
          
          {
            title: "Image File",
            name: "src",
            type: "image",
			options: {
				hotspot: true
			}
          },
          {
            title: "Date",
            name: "date",
            type:"date",
            options: {
              dateFormat: 'MMMM YYYY'
            }
          },
          {
            title: "Tags",
            name: "tags",
            type:"array",
            of: [
                  {
                    type: "string"
                  }
                
              
            ]
          }
          
        ] // end fields
      }, // END POST TYPE: IMAGE DOCUMENT
	  {	 // START POST TYPE: VIDEO
		title: "Video",
		name: "video",
		type: "document",
		fields: [
			{
			 name: "videoTitle",
			 title: "Title",
			 type: "string"
			},
			{
			 name: "videoURL",
			 title: "URL",
			 type: "url"
			},
			{
			 name: "videoFile",
			 title: "Source File",
			 type: "file"
			},
			{
			 name: "videoSlug",
			 type: "slug",
            description: "Click the generate button to auto-create a slug from the title.",
            options: {
              source: 'videoTitle',
              slugify: input => input.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '-').toLowerCase().slice(0,24)
            }
			},
			{
			 name: "videoPreview",
			 title: "Preview Image",
			 type: "image",
			 options: {
			 	hotspot: true
			 }
            },
			{
	 		 name: "videoDate",
			 type: "date",
			 title: "Release Date",
			 options: {
				dateFormat: "MM-DD-YYYY"
			 }
			},

		  {
 			title: "Content", 
  			name: "content",
  			type: "array", 
  			of: [{type: "block"}]
		  },
			{
             name: "tags",
             type:"array",
             of: [
                  {
                    type: "string"
                  }
            	 ]
			}	
		]
	  }, //END POST TYPE: VIDEO

	{   //START POST TYPE: website
		title: "Link",
		name: "link",
		type: "document",
		fields: [
			{
				title: "site URL",
				name: "url",
				type: "url"
			},
			{
				title:"Name or brief description",
				name: "name",
				type: "string"
			},
			{
				title: "Preview image",
				name: "preview",
				type: "image",
				options: {
					hotspot: true
				}
			},
			{
				title: "Date last updated",
				name: "date",
				type: "date",
				options: {
					dateFormat:"YYYY"
				}
			},
			{
				title: "Origin",
				name: "origin",
				type: "string",
				description: "self or other"
			}
		]
	} //would end comment here
    ]
  }
})
