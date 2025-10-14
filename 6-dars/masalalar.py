# def compareTriplets(a,b):
#     a_score=0
#     b_score=0
#     for i in range(len(a)):
#         if a[i]>b[i]:
#             a_score+=1
#         elif a[i]==b[i]:
#             continue
#         else:
#             b_score+=1

#     return [a_score,b_score]
            


# a=[5,6,7]
# b=[3,6,10]
# print(compareTriplets(a,b))

# def diagonalDifference(arr):
#     for i in range(len(arr)):
#         for j in range(len(arr)):
#             print(arr[i][0])
#             print(arr[j][1])








# arr=[[11,2,4],
#      [4,5,6],
#      [10,8,-12]]
# print(diagonalDifference(arr))




# def removeElement(nums:list[int],val:int)->int:
#     for i in range(len(nums)):
#         if nums[i]==val:
#             print(nums[i])
#     print(nums)


# nums = [0,1,2,2,3,0,4,2], val = 2
# removeElement(nums,val)




def topKFrequent(nums: list[int], k: int) ->list[int]:
    lst=[]
    if len(nums)==1 or len(nums)==2:
        return nums[0]
    else:
        for i in range(len(nums)):
            for j in range(i+1,len(nums)):
                if nums[i]==nums[j]:
                    lst.append(nums[i])
        st=set(lst)
        lst=list(st)
        return lst
        

nums=[7,7]
k=1
print(topKFrequent(nums,k))