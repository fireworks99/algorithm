import { sidebar } from "vuepress-theme-hope";

export default sidebar({
  "/": [
    {
      text: '',
      icon: 'creative',
      prefix: 'note/',
      children: [
        '01_chapter_computational_complexity/', // 这里结尾需要添加'/'表示目录
        '02_chapter_data_structure/', 
        '03_chapter_tree/',
        '04_chapter_heap/',
        '05_chapter_graph/',
        '06_chapter_search/',
        '07_chapter_sort/',
        '08_chapter_divide_and_conquer/',
        '09_chapter_dynamic_programming/'
      ],
    },
  ],

  '/note/': 'structure',
});
