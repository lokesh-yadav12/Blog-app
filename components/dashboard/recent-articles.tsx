"use client";
import React, { useTransition } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import Link from "next/link";
//import   {prisma}  from "@/lib/prisma";
import { deleteArticle } from "@/actions/delete-article";
import { Prisma } from "@prisma/client";
 
type RecentArticlesProps = {
  articles: Prisma.ArticlesGetPayload<{
    include: {
      comments: true;
      author: {
        select: {
          name: true;
          email: true;
          imageUrl: true;
        };
      };
    };
  }>[];
};

const RecentArticles: React.FC<RecentArticlesProps> = ({ articles }) => {
  return (
    <Card className="mb-6 sm:mb-8">
      <CardHeader className="px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <CardTitle className="text-lg sm:text-xl">Recent Articles</CardTitle>
          <Button variant="ghost" size="sm" className="text-muted-foreground self-start sm:self-auto">
            View All →
          </Button>
        </div>
      </CardHeader>
      {!articles.length ? (
        <CardContent className="px-4 sm:px-6">No articles found.</CardContent>
      ) : (
        <CardContent className="px-0 sm:px-6">
          <div className="overflow-x-auto">
            <Table className="min-w-full">
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[200px] px-4 sm:px-4">Title</TableHead>
                  <TableHead className="min-w-[80px] px-2 sm:px-4">Status</TableHead>
                  <TableHead className="min-w-[80px] px-2 sm:px-4 text-center">Comments</TableHead>
                  <TableHead className="min-w-[120px] px-2 sm:px-4 hidden sm:table-cell">Date</TableHead>
                  <TableHead className="min-w-[140px] px-4 sm:px-4">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {articles.slice(0, 5).map((article) => (
                  <TableRow key={article.id}>
                    <TableCell className="font-medium px-4 sm:px-4 max-w-[200px]">
                      <div className="truncate" title={article.title}>
                        {article.title}
                      </div>
                    </TableCell>
                    <TableCell className="px-2 sm:px-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800 whitespace-nowrap">
                        Published
                      </span> 
                    </TableCell>
                    <TableCell className="px-2 sm:px-4 text-center">{article.comments.length}</TableCell>
                    <TableCell className="px-2 sm:px-4 hidden sm:table-cell text-sm">
                      {new Date(article.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="px-4 sm:px-4">
                      <div className="flex gap-1 sm:gap-2">
                        <Link href={`/dashboard/articles/${article.id}/edit`}>
                          <Button variant="ghost" size="sm" className="text-xs sm:text-sm px-2 sm:px-3">
                            Edit
                          </Button>
                        </Link>
                        <DeleteButton articleId={article.id} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default RecentArticles;

type DeleteButtonProps = {
  articleId: string;
};

const DeleteButton: React.FC<DeleteButtonProps> = ({ articleId }) => {
  const [isPending, startTransition] = useTransition();

  return (
    <form
      action={() =>
        startTransition(async () => {
          await deleteArticle(articleId);
        })
      }
    >
      <Button 
        disabled={isPending} 
        variant="ghost" 
        size="sm" 
        type="submit"
        className="text-xs sm:text-sm px-2 sm:px-3"
      >
        {isPending ? "..." : "Delete"}
      </Button>
    </form>
  );
};
